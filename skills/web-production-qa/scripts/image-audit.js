async () => {
  const d = document, w = window;
  for (let y = 0; y < d.documentElement.scrollHeight; y += 400) { w.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); }
  await new Promise(r => setTimeout(r, 800));
  const imgs = [...d.querySelectorAll('img')].filter(i => i.getBoundingClientRect().width > 150).map(i => {
    const r = i.getBoundingClientRect(); const s = w.getComputedStyle(i);
    const ratioN = i.naturalWidth / i.naturalHeight, ratioR = r.width / r.height;
    return { src: i.currentSrc.split('/').pop().slice(0, 45), nat: i.naturalWidth + 'x' + i.naturalHeight, ren: Math.round(r.width) + 'x' + Math.round(r.height), dens: +(i.naturalWidth / r.width).toFixed(2), fit: s.objectFit, distort: (s.objectFit === 'fill') ? +(ratioR / ratioN).toFixed(2) : 1, y: Math.round(r.top + scrollY) };
  });
  const aos = [...d.querySelectorAll('[data-aos]')].filter(e => e.querySelector('img') || e.tagName === 'IMG').slice(0, 14).map(e => (e.dataset.aos || '') + ':' + (e.dataset.aosDelay || '0') + ':' + (e.dataset.aosDuration || '-'));
  w.scrollTo(0, 0);
  return { dpr: devicePixelRatio, lowres: imgs.filter(i => i.dens < 1.6), distorted: imgs.filter(i => Math.abs(i.distort - 1) > 0.03), aos };
}
