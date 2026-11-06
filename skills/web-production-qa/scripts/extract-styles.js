async () => {
  // scroll to trigger lazy load
  const H = () => document.documentElement.scrollHeight;
  for (let y = 0; y < H(); y += 350) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 220)); } await new Promise(r => setTimeout(r, 1200));
  window.scrollTo(0, 0);
  await document.fonts.ready;
  await new Promise(r => setTimeout(r, 400));
  const hex = c => {
    const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return c;
    const p = m[1].split(',').map(s => parseFloat(s));
    const h = '#' + p.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
    return p.length > 3 && p[3] < 1 ? h + '@' + p[3] : h;
  };
  const vis = el => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0 && r.width > 0 && r.height > 0; };
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  let n;
  while ((n = walker.nextNode())) {
    const t = n.textContent.replace(/\s+/g, ' ').trim();
    if (t.length < 2) continue;
    const el = n.parentElement;
    if (!el || seen.has(el) || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue;
    if (!vis(el)) continue;
    // skip if inside hidden modal/menu
    if (el.closest('[hidden],[aria-hidden="true"]')) continue;
    seen.add(el);
    const s = getComputedStyle(el); const r = el.getBoundingClientRect();
    const full = el.innerText.replace(/\s+/g, ' ').trim();
    texts.push({
      t: full.slice(0, 90), tag: el.tagName.toLowerCase(), cls: (el.className && el.className.baseVal === undefined ? el.className : '').toString().slice(0, 60),
      x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height),
      ff: s.fontFamily.split(',')[0].replace(/"/g, ''), fs: parseFloat(s.fontSize), fw: s.fontWeight, fst: s.fontStyle,
      lh: s.lineHeight === 'normal' ? 'normal' : parseFloat(s.lineHeight), ls: s.letterSpacing, tt: s.textTransform, c: hex(s.color), ta: s.textAlign,
    });
  }
  // interactive boxes
  const boxes = [...document.querySelectorAll('a,button,input,select,textarea,[role=button]')].filter(vis).map(el => {
    const s = getComputedStyle(el); const r = el.getBoundingClientRect();
    return { t: (el.innerText || el.value || el.placeholder || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 50), tag: el.tagName.toLowerCase(), cls: (el.className || '').toString().slice(0, 60),
      x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height),
      pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat).join(' '), bg: hex(s.backgroundColor), br: s.borderRadius, bd: s.borderWidth + ' ' + hex(s.borderColor), gap: s.gap };
  }).filter(b => b.w > 1);
  // top-level modules
  const main = document.querySelector('main') || document.body;
  const mods = [...document.querySelectorAll('body > header, header, main > *, body > footer, footer, main section')].filter((e, i, a) => a.indexOf(e) === i && vis(e)).map(el => {
    const s = getComputedStyle(el); const r = el.getBoundingClientRect();
    return { tag: el.tagName.toLowerCase(), cls: (el.className || '').toString().slice(0, 70), y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width), pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat).join(' '), bg: hex(s.backgroundColor) };
  });
  return { url: location.href, vw: innerWidth, docH: H(), hscroll: document.documentElement.scrollWidth > innerWidth, texts, boxes, mods };
}
