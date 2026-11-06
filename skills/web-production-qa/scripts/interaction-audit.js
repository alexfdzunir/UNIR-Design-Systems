// Paste into chrome-devtools evaluate_script on each route (desktop). Returns, per link/button
// class, whether any :hover / :focus-visible rule reaches it, the focus outline it gets, the
// content links whose destination is the home, '#', empty or a non-production host, and
// whether a skip link exists. Every finding still needs a visual check before it is reported.
async () => {
  const rules = [];
  const walk = (list) => { for (const r of list) { try { if (r.cssRules) walk(r.cssRules); if (r.selectorText && /:hover|:focus-visible/.test(r.selectorText)) rules.push(r); } catch (e) {} } };
  for (const s of document.styleSheets) { try { walk(s.cssRules); } catch (e) {} }
  const reached = (el, pseudo) => rules.filter(r => r.selectorText.includes(pseudo) && r.selectorText.split(',').some(sel => {
    const [a, b = ''] = sel.split(pseudo); try { return el.closest(a.trim() || '*') && (!b.trim() || el.matches(b.trim()) || el.closest(b.trim())); } catch (e) { return false; }
  })).length;
  const groups = {};
  for (const el of document.querySelectorAll('a[href], button')) {
    const r = el.getBoundingClientRect(); if (!r.width) continue;
    const zone = el.closest('header') ? 'header' : el.closest('footer') ? 'footer' : el.closest('[role=dialog]') ? 'modal' : 'main';
    const key = zone + ' ' + el.tagName.toLowerCase() + '.' + (el.className || '').toString().split(' ')[0];
    if (groups[key]) continue;
    el.focus({ focusVisible: true }); const s = getComputedStyle(el);
    groups[key] = { text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 30), hover: reached(el, ':hover'), focusVisible: reached(el, ':focus-visible'), outline: s.outlineStyle === 'none' ? 'none' : s.outlineStyle + ' ' + s.outlineWidth };
  }
  document.activeElement.blur();
  const home = location.origin + '/';
  const badLinks = [...document.querySelectorAll('main a[href], [role=dialog] a[href]')].filter(a => {
    const h = a.getAttribute('href'); return !h || h === '#' || h === 'URL' || (a.href === home && location.href !== home) || (/^https?:/.test(a.href) && new URL(a.href).hostname.endsWith('.local'));
  }).map(a => (a.innerText || '').trim().slice(0, 40) + ' → ' + a.getAttribute('href'));
  const skip = !!document.querySelector('a[href^="#main"], a[href^="#content"], .skip-link, [class*=skip]');
  return { url: location.pathname, groups, badLinks: [...new Set(badLinks)], skip };
}
