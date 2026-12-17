#!/usr/bin/env python3
"""Plan and check landing assets for the UNIR AEM DAM.

  plan  <matrix.xlsx|.csv>   -> Markdown plan (route + filename per row) and Jira note draft
  check <folder> [--type T]  -> validate files exported from Figma (name, format, size, weight < 450 KB)
  optimize <files...> [--batch B] -> best-quality copy under 450 KB in ~/Downloads/B

Stdlib only. Rules live in ../reference.md; keep both in sync.
"""
import argparse, csv, re, shutil, subprocess, sys, tempfile, unicodedata, zipfile
import xml.etree.ElementTree as ET
from collections import OrderedDict
from pathlib import Path

NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

# 4th token of the landing slug: [country]-[esp|gen]-[degree]-[AREA]-[name]
AREA_CODES = {"gene": "A00-Multiarea", "gen": "A00-Multiarea", "ed": "A01-Educacion", "edu": "A01-Educacion",
              "jur": "A02-Derecho", "hum": "A07-Humanidades", "ing": "A10-Ingeniería y Tecnología",
              "sal": "A12-Ciencias de la Salud"}
# URL codes without a 1:1 DAM area: left as a gap with candidates
AREA_CANDIDATES = {"em": "A05-Empresa / A08-MBA / A09-Marketing y Comunicación",
                   "emp": "A05-Empresa / A08-MBA / A09-Marketing y Comunicación",
                   "art": "A06-Artes / A11-Diseño", "com": "A09-Marketing y Comunicación",
                   "soc": "A13-Ciencias Sociales / A03-Ciencias Politicas y Relaciones Int."}

MARKETS = {"eeuu": "USA", "usa": "USA", "espana": "España", "españa": "España"}
KNOWN_MARKETS = {"Argentina", "Chile", "Colombia", "Costa Rica", "Ecuador", "España", "USA"}  # folders seen in the DAM

# (keyword, root, folder, folder in Spain, needs area)
TYPES = [
    ("logo", "transversal", "M28-Logos", "M28-Logos", False),
    ("testimon", "transversal", "M14-Testimonios", "M14-Testimonios", True),
    ("docent", "transversal", "M23D-Docentes", "M23D-Docentes", True),
    ("pde", "transversal", "M11-PDEs", "M11-PDEs", False),
    ("hero", "estudiar", "M07-Hero", "Hero", True),
    ("portada", "estudiar", "M07-Hero", "Hero", True),
    ("texto", "estudiar", "M18-Texto&Media", "Text and Media", True),
    ("media", "estudiar", "M18-Texto&Media", "Text and Media", True),
    ("expandible", "estudiar", "M22-Expandible", "Expandible", True),
    ("carrusel", "estudiar", "M23-Carrousel(Experiencias)", "Experiencias", True),
    ("carrousel", "estudiar", "M23-Carrousel(Experiencias)", "Experiencias", True),
    ("experiencia", "estudiar", "M23-Carrousel(Experiencias)", "Experiencias", True),
    ("seccion", "estudiar", "M35-Secciones(Cierre)", "Secciones", True),
    ("cierre", "estudiar", "M35-Secciones(Cierre)", "Secciones", True),
]

MAX_KB = 450  # every export from Figma stays under this before upload

SPECS = {  # min size, formats, name pattern
    "hero": ((2560, 1440), {"jpg", "jpeg"}, r"^[a-z0-9-]+-unir-portada$"),
    "testimonio": ((648, 648), {"jpg", "jpeg"}, r"^testimonio-[a-z0-9-]+$"),
    "logo": (None, {"svg", "png"}, r"^logo-[a-z0-9-]+-(h|v)-(color|byn|negativo)$"),
    "docente": (None, {"jpg", "jpeg", "png"}, r"^[a-z0-9]+(-[a-z0-9]+)+$"),
}


def slug(text):
    t = unicodedata.normalize("NFKD", text.lower()).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def read_xlsx(path):
    z = zipfile.ZipFile(path)
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS):
            shared.append("".join(t.text or "" for t in si.iter(f"{{{NS['m']}}}t")))
    sheets = sorted((n for n in z.namelist() if re.match(r"xl/worksheets/sheet\d+\.xml$", n)),
                    key=lambda n: int(re.search(r"(\d+)\.xml$", n).group(1)))
    return [read_sheet(z, n, shared) for n in sheets]


def read_sheet(z, sheet, shared):
    rows = []
    for row in ET.fromstring(z.read(sheet)).iter(f"{{{NS['m']}}}row"):
        cells = {}
        for c in row.findall("m:c", NS):
            col = re.match(r"[A-Z]+", c.get("r")).group()
            idx = 0
            for ch in col:
                idx = idx * 26 + ord(ch) - 64
            v = c.find("m:v", NS)
            if c.get("t") == "s" and v is not None:
                val = shared[int(v.text)]
            elif c.get("t") == "inlineStr":
                val = "".join(t.text or "" for t in c.iter(f"{{{NS['m']}}}t"))
            else:
                val = v.text if v is not None else ""
            cells[idx - 1] = (val or "").strip()
        rows.append([cells.get(i, "") for i in range(max(cells, default=-1) + 1)])
    return rows


def read_rows(path):
    if path.suffix.lower() == ".csv":
        with open(path, newline="", encoding="utf-8-sig") as f:
            return [[c.strip() for c in r] for r in csv.reader(f)]
    sheets = read_xlsx(path)  # the matrix may live on any sheet
    return next((rows for rows in sheets if header_index(rows) is not None), sheets[0])


def header_index(rows):
    for i, r in enumerate(rows):
        low = [slug(c) for c in r]
        if "mercado" in low and any(c.startswith("tipo") for c in low):
            return i
    return None


def find_header(rows):
    i = header_index(rows)
    if i is not None:
        return i, [slug(c) for c in rows[i]]
    sys.exit("No encuentro la cabecera (fila con MERCADO y Tipo de asset).")


def col(header, *prefixes):
    for p in prefixes:
        for i, h in enumerate(header):
            if h.startswith(p):
                return i
    return None


def market_name(raw):
    key = slug(raw).replace("-", "")
    name = MARKETS.get(key, MARKETS.get(raw.lower(), raw.title()))
    return name if name in KNOWN_MARKETS else f"[MERCADO? '{raw}': carpeta del DAM sin confirmar]"


def area_from_url(url, titulacion):
    if "beca" in slug(titulacion):
        return "A00-Multiarea"
    m = re.search(r"/[a-z-]+/[a-z]{2,3}-[a-z]+-([a-z]+)-([a-z]+)-", url)
    if m and m.group(1) == "bec":
        return "A00-Multiarea"
    code = m.group(2) if m else ""
    if code in AREA_CODES:
        return AREA_CODES[code]
    hint = f": {AREA_CANDIDATES[code]}" if code in AREA_CANDIDATES else ""
    return f"[ÁREA? código '{code or 'n/d'}'{hint}]"


def route(tipo, market, area, titulacion):
    t = slug(tipo)
    for key, root, folder, folder_es, needs_area in TYPES:
        if key in t:
            spain = market == "España"
            f = folder_es if spain else folder
            if root == "transversal":
                parts = ["UNIR Transversal", "Assets", market, f]
                if spain and folder == "M28-Logos":
                    parts.append("[NN-Logos-<letra>]")
            else:
                parts = ["Unir Estudiar", "Assets", market, "Componentes", f]
                if spain and folder == "M07-Hero":
                    parts.append("[Grado|Máster]" if not re.search(r"grado|master|máster", titulacion, re.I)
                                 else ("Grado" if re.search(r"grado", titulacion, re.I) else "Máster"))
            if needs_area:
                parts.append(area)
            return key, " > ".join(parts)
    return None, f"[TIPO NO RECONOCIDO: {tipo}]"


def filename(kind, titulacion, asset):
    base = slug(Path(asset.split("?")[0].rstrip("/")).stem) if asset else ""  # bare name or URL basename
    if kind == "logo":
        return f"logo-{re.sub(r'^logo-', '', base) or '<entidad>'}-<h|v>-<color|byn|negativo>.svg"
    if kind in ("hero", "portada"):
        return f"{slug(titulacion)[:50]}-unir-portada.jpg"
    if kind == "testimon":
        return "testimonio-<apellido1>-<apellido2>.jpg"
    if kind == "docent":
        return "<nombre>-<apellidos>.jpg"
    return f"{base or slug(titulacion)[:50]}.jpg"


def cmd_plan(args):
    rows = read_rows(Path(args.matrix))
    h, header = find_header(rows)
    c = {k: col(header, *p) for k, p in {
        "prio": ("prio",), "mercado": ("mercado",), "tit": ("titulacion",),
        "url": ("ruta-aem", "url", "ruta"), "tipo": ("tipo",), "accion": ("accion",),
        "asset": ("asset-solicitado", "asset")}.items()}
    get = lambda r, k: r[c[k]] if c[k] is not None and c[k] < len(r) else ""
    plan = []
    for r in rows[h + 1:]:
        if not get(r, "mercado") or not get(r, "tipo"):
            continue
        market = market_name(get(r, "mercado"))
        area = area_from_url(get(r, "url"), get(r, "tit"))
        kind, rt = route(get(r, "tipo"), market, area, get(r, "tit"))
        plan.append(dict(prio=get(r, "prio"), market=market, raw_market=get(r, "mercado").upper(), tit=get(r, "tit"), url=get(r, "url"),
                         tipo=get(r, "tipo"), accion=get(r, "accion"), route=rt,
                         name=filename(kind, get(r, "tit"), get(r, "asset")), asset=get(r, "asset")))
    print(f"# Plan de subida ({len(plan)} assets)\n")
    print("| PRIO | Mercado | Landing | Tipo | Acción | Ruta DAM | Nombre propuesto |\n|---|---|---|---|---|---|---|")
    for p in plan:
        print(f"| {p['prio']} | {p['market']} | {p['tit'][:40]} | {p['tipo']} | {p['accion']} | {p['route']} | `{p['name']}` |")
    pending = [p for p in plan if "[" in p["route"] or "<" in p["name"]]
    if pending:
        print("\nConfirma cada carpeta en el árbol del DAM: los nombres varían por mercado (Chile: `M14-Testimonio`).")
        print(f"\n**{len(pending)} filas con huecos** (`[...]` o `<...>`): complétalos mirando el archivo y la landing.")
    groups = OrderedDict()
    for p in plan:
        groups.setdefault((p["prio"], p["raw_market"]), OrderedDict()).setdefault((p["tit"], p["url"]), OrderedDict()) \
            .setdefault(p["route"].replace(" > ", "→"), []).append(p["name"])
    prios = sorted({p["prio"].replace("Prio", "").strip() for p in plan})
    print("\n# Nota interna de Jira\n\n```")
    print(f"¡Hola, @{args.mention}!\nOs pasamos los assets de las PRIO {' Y '.join(prios)}:\n")
    for (prio, market), landings in groups.items():
        print(f"PRIORIDAD {prio.replace('Prio', '').strip()} - {market.upper()}:")
        for (tit, url), routes in landings.items():
            print(f"{tit} | UNIR  ({url})")
            for rt, names in routes.items():
                print(f"-Ruta:\n{rt}\n-Nomenclatura:")
                print("\n".join(dict.fromkeys(names)))
            print()
    print("```")


def image_size(path):
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(path)],
                         capture_output=True, text=True).stdout
    w = re.search(r"pixelWidth: (\d+)", out)
    h = re.search(r"pixelHeight: (\d+)", out)
    return (int(w.group(1)), int(h.group(1))) if w and h else None


def has_alpha(path):
    out = subprocess.run(["sips", "-g", "hasAlpha", str(path)], capture_output=True, text=True).stdout
    return "hasAlpha: yes" in out


def guess_type(stem):
    if stem.startswith("logo-"):
        return "logo"
    if stem.startswith("testimonio-"):
        return "testimonio"
    if stem.endswith("-portada"):
        return "hero"
    return None


def cmd_check(args):
    files = [p for p in sorted(Path(args.folder).iterdir()) if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp", ".svg")]
    sys.exit(1 if check_files(files, args.type) else 0)


def check_files(files, kind_override=None):
    bad = 0
    for p in files:
        issues, warns, stem, ext = [], [], p.stem, p.suffix.lower().lstrip(".")
        if not re.fullmatch(r"[a-z0-9áéíóúüñ]+(-[a-z0-9áéíóúüñ]+)*", stem):
            issues.append(f"nombre no normalizado (propuesta: {slug(stem)}.{ext})")
        elif stem != slug(stem):
            warns.append("lleva tildes o ñ: el DAM las admite, pero sin ellas se busca mejor")
        kind = kind_override or guess_type(slug(stem))
        size = image_size(p)
        kb = p.stat().st_size / 1024
        if kind in SPECS:
            minsize, fmts, pattern = SPECS[kind]
            if not re.match(pattern, slug(stem)):
                issues.append(f"no sigue la nomenclatura de {kind}")
            if ext not in fmts:
                issues.append(f"formato {ext}, se espera {'/'.join(sorted(fmts))}")
            if kind == "logo" and ext == "png" and not has_alpha(p):
                issues.append("PNG sin canal alfa: el logo necesita fondo transparente")
            if kind == "logo" and ext == "png" and size and size != (152, 72):
                warns.append(f"{size[0]}x{size[1]}: los logos M28 se exportan del frame de 152x72")
            if kind == "hero":
                warns.append("revisa con el Vector del frame que la cabeza quede entera y centrada arriba a la derecha")
            if minsize and size and (size[0] < minsize[0] or size[1] < minsize[1]):
                issues.append(f"{size[0]}x{size[1]} por debajo del mínimo {minsize[0]}x{minsize[1]}")
        else:
            issues.append("tipo desconocido: pasa --type")
        if kb > MAX_KB:
            issues.append(f"{kb:.0f} KB, reexporta u optimiza por debajo de {MAX_KB} KB")
        bad += bool(issues)
        dims = f"{size[0]}x{size[1]}" if size else "?"
        print(f"{'OK ' if not issues else 'ERR'} {p.name} [{kind or '?'}, {dims}, {kb:.0f} KB]" +
              "".join(f"\n    - {i}" for i in issues) + "".join(f"\n    ~ aviso: {w}" for w in warns))
    print(f"\n{len(files) - bad}/{len(files)} archivos listos.")
    return bad


def sips_jpeg(src, dst, quality):
    subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", str(quality), str(src), "--out", str(dst)],
                   capture_output=True, check=True)
    return dst.stat().st_size / 1024


def best_jpeg(src, dst, max_kb):
    """Highest JPEG quality (1-100) that stays under max_kb, at full resolution; None if none fits."""
    lo, hi, best = 1, 100, None
    while lo <= hi:
        q = (lo + hi) // 2
        if sips_jpeg(src, dst, q) <= max_kb:
            best, lo = q, q + 1
        else:
            hi = q - 1
    if best:
        sips_jpeg(src, dst, best)
    return best


def fit_png(src, dst, max_kb):
    """PNG keeps every pixel (lossless); it only shrinks when it is still over max_kb."""
    subprocess.run(["sips", "-s", "format", "png", str(src), "--out", str(dst)], capture_output=True, check=True)
    side = max(image_size(dst) or (0, 0))
    while dst.stat().st_size / 1024 > max_kb and side > 200:
        side = int(side * 0.9)
        subprocess.run(["sips", "-s", "format", "png", "-Z", str(side), str(src), "--out", str(dst)],
                       capture_output=True, check=True)
    return side


def cmd_optimize(args):
    out = Path(args.out).expanduser() if args.out else Path.home() / "Downloads" / (args.batch or "dam-assets")
    out.mkdir(parents=True, exist_ok=True)
    done = []
    for src in map(Path, args.files):
        stem, ext = src.stem, src.suffix.lower()
        kind = args.type or guess_type(slug(stem))
        if kind == "logo" and ext == ".svg":
            dst = out / src.name
            shutil.copyfile(src, dst)
            note = "SVG copiado tal cual"
        elif kind == "logo":
            dst = out / f"{stem}.png"
            note = f"PNG sin pérdida, lado mayor {fit_png(src, dst, args.max_kb)} px"
        else:
            dst = out / f"{stem}.jpg"
            with tempfile.TemporaryDirectory() as tmp:
                q = best_jpeg(src, Path(tmp) / dst.name, args.max_kb)
                if q is None:
                    sys.exit(f"{src.name}: ni con calidad 1 baja de {args.max_kb} KB; revisa el export.")
                shutil.copyfile(Path(tmp) / dst.name, dst)
            note = f"JPG calidad {q} (la más alta que cabe en {args.max_kb} KB)"
        print(f"{dst}  [{note}, {dst.stat().st_size / 1024:.0f} KB]")
        done.append(dst)
    print()
    sys.exit(1 if check_files(done, args.type) else 0)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("plan"); p.add_argument("matrix"); p.add_argument("--mention", default="persona-contenidos")
    p.set_defaults(fn=cmd_plan)
    c = sub.add_parser("check"); c.add_argument("folder"); c.add_argument("--type", choices=sorted(SPECS))
    c.set_defaults(fn=cmd_check)
    o = sub.add_parser("optimize"); o.add_argument("files", nargs="+")
    o.add_argument("--batch", help="carpeta de la tanda en ~/Downloads (slug de la landing)")
    o.add_argument("--out", help="carpeta de salida distinta de ~/Downloads/<batch>")
    o.add_argument("--max-kb", type=int, default=MAX_KB); o.add_argument("--type", choices=sorted(SPECS))
    o.set_defaults(fn=cmd_optimize)
    a = ap.parse_args(); a.fn(a)


if __name__ == "__main__":
    main()
