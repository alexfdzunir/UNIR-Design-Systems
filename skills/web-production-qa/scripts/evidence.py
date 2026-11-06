"""Side-by-side images for review and cropped evidence for the Figma board.

Every coordinate is in CSS px of the page; the device pixel ratio of each screenshot is
derived from its width and the viewport width you pass, so 1x and 2x captures mix safely.

  sbs     python3 evidence.py sbs FIG.png FIGVW PROD.png PRODVW Y0F Y1F Y0P Y1P OUT.png [scale]
          Figma slice left, production slice right, both scaled to the Figma width.
  strip   python3 evidence.py strip FIG.png PROD.png OUT.png PIECES [scale]
          Mobile overview: both full pages cut in PIECES slices, pairs side by side.
  crop    python3 evidence.py crop IMG.png VW X Y W H OUT.png [maxw=820] [maxh=760]
          One evidence crop for a board column (fits 820 x 760, never upscales past 2x).
  contact python3 evidence.py contact DIR OUT.png
          Thumbnail sheet of DIR/<key>-f.png + DIR/<key>-p.png pairs to review every crop at once.
"""
import glob, os, sys
from PIL import Image, ImageDraw


def ratio(im, vw):
    return im.width / float(vw)


def cut(path, vw, x, y, w, h):
    im = Image.open(path).convert('RGB'); r = ratio(im, vw)
    return im.crop((int(x * r), int(y * r), int((x + w) * r), int((y + h) * r))), r


def sbs(fig, fvw, prod, pvw, y0f, y1f, y0p, y1p, out, sc=0.5):
    a, _ = cut(fig, fvw, 0, y0f, fvw, y1f - y0f)
    b, _ = cut(prod, pvw, 0, y0p, pvw, y1p - y0p)
    b = b.resize((a.width, int(b.height * a.width / b.width)))
    h = max(a.height, b.height); W = a.width + b.width + 20
    c = Image.new('RGB', (W, h + 30), (255, 0, 255)); c.paste(a, (0, 30)); c.paste(b, (a.width + 20, 30))
    d = ImageDraw.Draw(c); d.text((10, 8), 'FIGMA', fill='white'); d.text((a.width + 30, 8), 'PRODUCCION', fill='white')
    c.resize((int(W * sc), int((h + 30) * sc))).save(out)


def strip(fig, prod, out, k, sc=0.5):
    A = Image.open(fig).convert('RGB'); A = A.resize((375, int(A.height * 375 / A.width)))
    B = Image.open(prod).convert('RGB'); B = B.resize((375, int(B.height * 375 / B.width)))
    sa, sb = A.height / k, B.height / k
    C = Image.new('RGB', (k * 780, int(max(sa, sb)) + 20), (255, 0, 255)); d = ImageDraw.Draw(C)
    for i in range(k):
        x = i * 780
        C.paste(A.crop((0, int(i * sa), 375, int((i + 1) * sa))), (x, 20))
        C.paste(B.crop((0, int(i * sb), 375, int((i + 1) * sb))), (x + 378, 20))
        d.text((x + 4, 4), 'F%d' % (i + 1), fill='white'); d.text((x + 382, 4), 'P%d' % (i + 1), fill='white')
    C.resize((int(C.width * sc), int(C.height * sc))).save(out)


def crop(path, vw, x, y, w, h, out, maxw=820, maxh=760):
    c, _ = cut(path, vw, x, y, w, h)
    s = min(maxw / c.width, maxh / c.height, 2.0)
    c.resize((max(1, int(c.width * s)), max(1, int(c.height * s))), Image.LANCZOS).save(out)


def contact(folder, out, tw=150, cols=5):
    keys = sorted({os.path.basename(p)[:-6] for p in glob.glob(os.path.join(folder, '*-f.png'))})
    rows = (len(keys) + cols - 1) // cols
    C = Image.new('RGB', (cols * (2 * tw + 30), rows * (tw + 18)), 'white'); d = ImageDraw.Draw(C)
    for i, k in enumerate(keys):
        x, y = (i % cols) * (2 * tw + 30), (i // cols) * (tw + 18)
        for j, s in enumerate('fp'):
            im = Image.open(os.path.join(folder, '%s-%s.png' % (k, s))); im.thumbnail((tw, tw)); C.paste(im, (x + j * (tw + 4), y + 16))
        d.text((x, y + 2), k, fill=(200, 0, 0))
    C.save(out)


if __name__ == '__main__':
    cmd, a = sys.argv[1], sys.argv[2:]
    if cmd == 'sbs':
        sbs(a[0], float(a[1]), a[2], float(a[3]), *map(int, a[4:8]), a[8], *(map(float, a[9:10])))
    elif cmd == 'strip':
        strip(a[0], a[1], a[2], int(a[3]), *(map(float, a[4:5])))
    elif cmd == 'crop':
        crop(a[0], float(a[1]), *map(int, a[2:6]), a[6], *map(int, a[7:9]))
    elif cmd == 'contact':
        contact(a[0], a[1])
    else:
        sys.exit(__doc__)
