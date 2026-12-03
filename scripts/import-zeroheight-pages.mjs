/*
 * Imports a read-only Zeroheight export into the explorer asset bundle.
 *
 * Usage: node scripts/import-zeroheight-pages.mjs /path/to/zeroheight-pages.json
 * The source is the response of Zeroheight's public page API. It deliberately
 * contains no session credentials; only the published ProseMirror documents are
 * retained here.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const source = process.argv[2];
if (!source) throw new Error('Provide the Zeroheight export path.');

const targets = {
  // Page templates
  '45f357': 'aem-pages-home', '795b59': 'aem-pages-facultad', '625874': 'aem-pages-revista',
  '005da2': 'aem-pages-distributiva', '04ca74': 'aem-pages-area-estudio', '38b93e': 'aem-pages-revista-categoria',
  '4768df': 'aem-pages-noticia', '0275ce': 'aem-pages-evento-detalle', '278f7a': 'aem-pages-ficha-mba',
  '494a7b': 'aem-pages-opinion', '216108': 'aem-pages-profesores', '12166e': 'aem-pages-becas',
  '927d05': 'aem-pages-beca-detalle', '5823e3': 'aem-pages-profesor-detalle', '83585b': 'aem-pages-faqs',
  '290dd9': 'aem-pages-ficha-mba', '06ff11': 'aem-pages-ficha-grado-educacion', '38ee07': 'aem-pages-ficha-mba',
  '3286f1': 'aem-pages-ficha-mba', '11b9da': 'aem-pages-ficha-mba', '491f29': 'aem-pages-landing-eventos',
  '38f926': 'aem-pages-actualidad', '403552': 'aem-pages-opiniones-fichas',
  // Components and modules referenced from page documentation
  '46a25f': 'aem-modules-navigation-header', '73e201': 'aem-modules-hero', '21da26': 'aem-modules-footer',
  '34d263': 'aem-modules-content-block', '800797': 'aem-modules-featured-data', '6066d8': 'aem-content-card',
  '80c010': 'aem-modules-list-block', '8383e5': 'aem-modules-filter-module', '310f9c': 'aem-modules-logo-gallery',
  '194fa7': 'aem-modules-card-block', '37d01d': 'aem-modules-featured-text', '11e3bc': 'aem-content-card',
  '32fcad': 'aem-modules-card-block', '680b3c': 'aem-modules-image-gallery',
  '86a6a0': 'aem-modules-banner', '85e0e0': 'aem-modules-section', '86e2f8': 'aem-modules-section',
  '14e858': 'aem-modules-hero', '07dec6': 'aem-modules-testimonial', '211b3b': 'aem-modules-accordion-block', '8964d6': 'aem-buttons-download-button',
  '98f1a8': 'aem-modules-form', '93cce5': 'aem-modules-image-gallery', '563255': 'aem-navigation-tabs',
  '7930f8': 'aem-navigation-pagination', '834e7d': 'aem-modules-share-banner', '903ce2': 'aem-navigation-anchor-menu',
};

const esc = (value = '') => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const uidFrom = (href = '') => href.match(/zeroheight\.com\/16c08fb72\/(?:v\/latest\/)?p\/([a-z0-9]{6})/i)?.[1];

function marks(node, content) {
  return (node.marks ?? []).reduce((html, mark) => {
    if (mark.type === 'strong') return `<strong>${html}</strong>`;
    if (mark.type === 'em') return `<em>${html}</em>`;
    if (mark.type === 'underline') return `<u>${html}</u>`;
    if (mark.type === 'code') return `<code>${html}</code>`;
    if (mark.type !== 'link') return html;
    const href = mark.attrs?.href ?? '';
    const target = targets[uidFrom(href) ?? ''];
    return target ? `<a href="./?ds=aem&amp;c=${target}">${html}</a>` : `<a href="${esc(href)}" target="_blank" rel="noopener">${html}</a>`;
  }, content);
}

function textContent(node) {
  if (Array.isArray(node)) return node.map(textContent).join('');
  if (!node || typeof node !== 'object') return '';
  return node.type === 'text' ? (node.text ?? '') : textContent(node.content ?? []);
}

function nodeHtml(node) {
  const children = (node.content ?? []).map(nodeHtml).join('');
  switch (node.type) {
    case 'text': return marks(node, esc(node.text));
    case 'hardBreak': return '<br />';
    case 'paragraph': return children ? `<p>${children}</p>` : '<p>&nbsp;</p>';
    case 'heading': return `<h${Math.min(Math.max(node.attrs?.level ?? 2, 1), 4)}>${children}</h${Math.min(Math.max(node.attrs?.level ?? 2, 1), 4)}>`;
    case 'bulletList': return `<ul>${children}</ul>`;
    case 'listItem': return `<li>${children}</li>`;
    case 'table': return `<div class="po-aem-doc__table-wrap"><table>${children}</table></div>`;
    case 'tableRow': return `<tr>${children}</tr>`;
    case 'tableCell': return `<td colspan="${node.attrs?.colspan ?? 1}" rowspan="${node.attrs?.rowspan ?? 1}">${children}</td>`;
    case 'horizontalRule': return '<hr />';
    case 'image': {
      const asset = node.attrs?.image ?? node.attrs?.src ?? node.attrs?.url ?? '';
      const src = asset.startsWith('/') ? `https://zeroheight.com${asset}` : asset;
      return src ? `<img src="${esc(src)}" alt="${esc(node.attrs?.alt ?? '')}" />` : '';
    }
    case 'livecode': return `<pre><code>${esc(textContent(node))}</code></pre>`;
    case 'livecodefile': return '';
    case 'comment': return '';
    default: return children;
  }
}

const raw = JSON.parse(await readFile(source, 'utf8'));
const pages = Object.fromEntries(Object.entries(raw).map(([key, response]) => {
  const page = response.page;
  const tabs = Object.values(page.content_node.tabs)
    .sort((a, b) => a.order - b.order)
    .map((tab) => ({ id: String(tab.uid), label: tab.name.trim(), html: (tab.contentNode.content ?? []).map(nodeHtml).join('') }));
  return [key, { uid: page.uid, name: page.name, target: targets[page.uid], tabs }];
}));

const output = resolve('explorer/src/assets/zeroheight-pages.json');
await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify({ pages }, null, 2) + '\n');
console.log(`${Object.keys(pages).length} Zeroheight pages -> ${output}`);
