import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ExplorerState } from '../explorer-state';
import { AEM_PAGE_SECTIONS, AEM_ZEROHEIGHT_PAGE_DOCS, type AemPageSectionId } from '../model';

type DocTab = { id: string; label: string; html: string };
type DocPage = { uid: string; name: string; target?: string; tabs: DocTab[] };
type DocsAsset = { pages: Record<string, DocPage> };

const SECTION_BY_LABEL: Record<string, AemPageSectionId> = {
  'diseño': 'design',
  'estructura': 'structure',
  'seo': 'seo',
  'analítica': 'analytics',
  'analitica': 'analytics',
  'cro': 'cro',
};

function sectionFor(label: string): AemPageSectionId {
  return SECTION_BY_LABEL[label.trim().toLocaleLowerCase('es')] ?? 'design';
}

/** Published Page documentation, rendered from the normalized Zeroheight source asset. */
@Component({
  selector: 'po-aem-page-docs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'po-aem-docs' },
  template: `
    @if (page(); as page) {
      <div class="po-aem-docs__inner">
        <header class="po-aem-docs__bar">
          <div class="po-aem-docs__heading">
            <button type="button" class="po-eyebrow" (click)="state.openSection(state.selected().category)">Páginas</button>
            <h1>{{ state.selected().title }}</h1>
          </div>
          <span class="po-aem-docs__source">{{ page.name }}</span>
        </header>
        <nav class="po-aem-docs__tabs" aria-label="Secciones de documentación">
          @for (tab of tabs(); track tab.id) {
            <button
              type="button"
              [class.po-aem-docs__tab--active]="activeTab().id === tab.id"
              [attr.aria-current]="activeTab().id === tab.id ? 'page' : null"
              (click)="select(tab)"
            >{{ tab.label }}</button>
          }
        </nav>
        @if (activeTab(); as tab) {
          <article class="po-aem-docs__content po-scroll" [innerHTML]="tab.html"></article>
        }
      </div>
    } @else if (loading()) {
      <p class="po-aem-docs__loading"><i class="ph ph-spinner-gap" aria-hidden="true"></i> Cargando documentación…</p>
    } @else {
      <p class="po-aem-docs__loading">No se ha podido cargar la documentación de esta página.</p>
    }
  `,
  styles: `
    :host { display: flex; height: 100%; min-width: 0; min-height: 0; overflow: hidden; background: var(--p-content-background); }
    .po-aem-docs__inner { display: flex; flex: 1; flex-direction: column; min-width: 0; min-height: 0; }
    .po-aem-docs__bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex: 0 0 var(--po-bar-height); padding: 0 24px; border-bottom: 1px solid var(--p-content-border-color); }
    .po-aem-docs__heading { display: flex; flex-direction: column; min-width: 0; line-height: 1.2; }
    .po-aem-docs__heading .po-eyebrow { align-self: flex-start; padding: 0; border: 0; background: none; color: var(--p-text-muted-color); font-family: inherit; cursor: pointer; }
    .po-aem-docs__heading .po-eyebrow:hover { color: var(--p-primary-color); text-decoration: underline; }
    h1 { margin: 0; overflow: hidden; font-size: 1.125rem; font-weight: 600; line-height: 1.2; text-overflow: ellipsis; white-space: nowrap; letter-spacing: 0; }
    .po-aem-docs__source { overflow: hidden; color: var(--p-text-muted-color); font-size: .8125rem; text-overflow: ellipsis; white-space: nowrap; }
    .po-aem-docs__tabs { display: flex; flex: 0 0 auto; gap: 4px; overflow-x: auto; margin: 0; padding: 0 24px; border-bottom: 1px solid var(--p-content-border-color); scrollbar-width: none; }
    .po-aem-docs__tabs::-webkit-scrollbar { display: none; }
    .po-aem-docs__tabs button { position: relative; flex: none; padding: 14px 16px; border: 0; background: none; color: var(--p-text-muted-color); font: inherit; font-weight: 500; white-space: nowrap; cursor: pointer; }
    .po-aem-docs__tabs button:hover { color: var(--p-text-color); background: var(--p-content-hover-background); }
    .po-aem-docs__tabs button::after { position: absolute; right: 16px; bottom: 0; left: 16px; height: 3px; background: var(--p-primary-color); content: ''; opacity: 0; }
    .po-aem-docs__tabs .po-aem-docs__tab--active { color: var(--p-text-color); font-weight: 700; }
    .po-aem-docs__tabs .po-aem-docs__tab--active::after { opacity: 1; }
    .po-aem-docs__content { flex: 1 1 auto; min-height: 0; padding: 32px max(24px, calc((100% - 1280px) / 2)); color: var(--p-text-color); font-size: .9375rem; line-height: 1.6; }
    .po-aem-docs__content ::ng-deep h1, .po-aem-docs__content ::ng-deep h2, .po-aem-docs__content ::ng-deep h3, .po-aem-docs__content ::ng-deep h4 { margin: 2.25rem 0 .75rem; line-height: 1.2; letter-spacing: -.015em; }
    .po-aem-docs__content ::ng-deep h1 { font-size: 1.75rem; }
    .po-aem-docs__content ::ng-deep h2 { font-size: 1.375rem; }
    .po-aem-docs__content ::ng-deep h3 { font-size: 1.125rem; }
    .po-aem-docs__content ::ng-deep p { margin: .75rem 0; }
    .po-aem-docs__content ::ng-deep ul { padding-inline-start: 1.4rem; }
    .po-aem-docs__content ::ng-deep li + li { margin-top: .35rem; }
    .po-aem-docs__content ::ng-deep a { color: var(--p-primary-color); font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
    .po-aem-docs__content ::ng-deep img { display: block; max-width: 100%; height: auto; margin: 1.25rem 0; border: 1px solid var(--p-content-border-color); border-radius: var(--po-radius); }
    .po-aem-docs__content ::ng-deep .po-aem-doc__table-wrap { overflow-x: auto; margin: 1.25rem 0; border: 1px solid var(--p-content-border-color); border-radius: var(--po-radius); }
    .po-aem-docs__content ::ng-deep table { width: 100%; border-collapse: collapse; font-size: .8125rem; }
    .po-aem-docs__content ::ng-deep td { min-width: 120px; padding: 10px 12px; border: 1px solid var(--p-content-border-color); vertical-align: top; }
    .po-aem-docs__content ::ng-deep tr:first-child td { background: var(--po-surface-2); font-weight: 700; }
    .po-aem-docs__content ::ng-deep pre { overflow: auto; padding: 16px; border-radius: var(--po-radius); background: var(--po-surface-3); font-family: var(--po-font-mono); font-size: .8125rem; }
    .po-aem-docs__content ::ng-deep code { font-family: var(--po-font-mono); }
    .po-aem-docs__content ::ng-deep hr { margin: 2rem 0; border: 0; border-top: 1px solid var(--p-content-border-color); }
    .po-aem-docs__loading { display: grid; place-content: center; gap: 12px; height: 100%; color: var(--p-text-muted-color); }
    .po-aem-docs__loading i { margin: auto; font-size: 1.5rem; animation: po-aem-docs-spin 1s linear infinite; }
    @keyframes po-aem-docs-spin { to { transform: rotate(360deg); } }
    @media (max-width: 767.98px) { .po-aem-docs__bar, .po-aem-docs__tabs { padding-inline: 16px; } .po-aem-docs__source { display: none; } .po-aem-docs__content { padding: 24px 16px 48px; } }
  `,
})
export class AemPageDocsComponent {
  protected readonly state = inject(ExplorerState);
  protected readonly sectionFor = sectionFor;
  private readonly asset = signal<DocsAsset | null>(null);
  protected readonly loading = signal(true);
  protected readonly page = computed(() => this.asset()?.pages[AEM_ZEROHEIGHT_PAGE_DOCS[this.state.selected().id]] ?? null);
  /** The page workflow always exposes five areas. Shared Home guidance fills genuine gaps in a source page. */
  protected readonly tabs = computed(() => {
    const page = this.page();
    const fallback = this.asset()?.pages['Home'];
    return AEM_PAGE_SECTIONS.flatMap((section) => {
      const fromPage = page?.tabs.find((tab) => sectionFor(tab.label) === section.id);
      const fromFallback = fallback?.tabs.find((tab) => sectionFor(tab.label) === section.id);
      return fromPage ?? fromFallback ? [fromPage ?? fromFallback!] : [];
    });
  });
  protected readonly activeTab = computed(() => this.tabs().find((tab) => sectionFor(tab.label) === this.state.aemPageSection()) ?? this.tabs()[0] ?? null);

  constructor() {
    void fetch('assets/zeroheight-pages.json')
      .then((response) => response.ok ? response.json() as Promise<DocsAsset> : Promise.reject(new Error(response.statusText)))
      .then((asset) => this.asset.set(asset))
      .catch(() => this.asset.set(null))
      .finally(() => this.loading.set(false));
  }

  protected select(tab: DocTab): void {
    this.state.setAemPageSection(sectionFor(tab.label));
  }
}
