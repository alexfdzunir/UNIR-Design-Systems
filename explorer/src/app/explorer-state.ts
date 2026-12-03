import { computed, effect, Injectable, signal } from '@angular/core';
import { usePreset } from '@primeuix/themes';
import { PrimeOneEstudiantes, PrimeOneFoundations, PrimeOneProdi } from '../../../src/theme/presets';
import { AEM_PAGE_SECTIONS, AEM_ZEROHEIGHT_PAGE_DOCS, CATEGORIES, DESIGN_SYSTEMS, type AemPageSectionId, type CategoryGroup, type CategoryId, type ComponentEntry, type DesignSystemId, type EventRecord, type ExplorerView, type MeasureData, type RenderedStory, type SchemeId, type ThemeId, type TokenRecord, type ViewportId } from './model';
import { buildRegistry } from './registry';

const PRESETS = { estudiantes: PrimeOneEstudiantes, prodi: PrimeOneProdi, foundations: PrimeOneFoundations };
const MAX_EVENTS = 50;
const CATALOG_KEY = 'po-explorer.catalog';
const PANEL_KEY = 'po-explorer.panel';
/** Same breakpoint as the drawer layout in styles.css; below it the preview switches to the tablet device. */
const COMPACT_QUERY = '(max-width: 1023.98px)';
/** Below it the preview switches to the mobile device (same breakpoint as the navbar theme dropdown). */
const MOBILE_QUERY = '(max-width: 767.98px)';

function readFlag(key: string, fallback: boolean): boolean {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value === '1';
  } catch {
    return fallback;
  }
}

function writeFlag(key: string, value: boolean): void {
  try {
    localStorage.setItem(key, value ? '1' : '0');
  } catch {
    // Storage unavailable (private mode): the preference just is not remembered.
  }
}

/** Single source of truth of the explorer: catalogue, selection, args, theme and event log. */
@Injectable({ providedIn: 'root' })
export class ExplorerState {
  readonly entries: ComponentEntry[] = buildRegistry();

  readonly query = signal('');
  /** Design system on show: PrimeOne (Angular) or AEM Portales (HTML/CSS/JS). `?ds=aem`. */
  readonly ds = signal<DesignSystemId>('prime-one');
  readonly designSystem = computed(() => DESIGN_SYSTEMS.find((d) => d.id === this.ds()) ?? DESIGN_SYSTEMS[0]);
  /** Area of the AEM page documentation selected in the upper navigation. */
  readonly aemPageSection = signal<AemPageSectionId>('design');
  /** Components of the design system on show. */
  readonly dsEntries = computed(() => this.entries.filter((e) => e.ds === this.ds()));
  /** General home (design system picker) by default; `?ds=` opens a design system, `?s=` a section, `?c=` a component. */
  readonly view = signal<ExplorerView>({ kind: 'portal' });
  /** Section of Foundations last picked (a new object each time, so picking it again scrolls again). */
  readonly foundationsTarget = signal<{ id: string } | null>(null);
  readonly selectedId = signal(this.entries[0]?.id ?? '');
  readonly presetId = signal('Default');
  /** Current values of the controls; missing keys fall back to the story base args. */
  readonly args = signal<Record<string, unknown>>({});
  readonly theme = signal<ThemeId>('estudiantes');
  readonly scheme = signal<SchemeId>('light');
  readonly viewport = signal<ViewportId>('auto');
  readonly events = signal<EventRecord[]>([]);
  /** Design tokens of the rendered component, reported by the preview frame. */
  readonly tokens = signal<TokenRecord[]>([]);
  /** Medidas tab: overlay on the component, element to measure and element highlighted from the list. */
  readonly inspect = signal<{ enabled: boolean; index: number | null; hover: number | null }>({ enabled: false, index: null, hover: null });
  readonly measure = signal<MeasureData | null>(null);
  /** Side columns; remembered per browser. */
  readonly catalogOpen = signal(readFlag(CATALOG_KEY, true));
  readonly panelOpen = signal(readFlag(PANEL_KEY, true));
  /** Narrow window: the side columns become drawers over the stage, closed by default. */
  readonly compact = signal(false);

  readonly selected = computed(() => this.entries.find((e) => e.id === this.selectedId()) ?? this.entries[0]);
  /** The selected AEM template has real page documentation imported from Zeroheight. */
  readonly hasAemPageDocumentation = computed(() => this.view().kind === 'component' && !!AEM_ZEROHEIGHT_PAGE_DOCS[this.selected().id]);
  /** The control panel is for components: page templates have nothing to configure. */
  readonly hasControls = computed(() => this.view().kind === 'component' && this.selected().category !== 'aem-pages');

  /** Catalogue filtered by the search text, grouped by category (empty groups removed). */
  readonly groups = computed<CategoryGroup[]>(() => {
    const q = normalize(this.query());
    return CATEGORIES.filter((category) => category.ds === this.ds()).map((category) => ({
      ...category,
      entries: this.entries.filter((e) => e.category === category.id && (!q || normalize(e.title).includes(q) || normalize(category.label).includes(q))),
    })).filter((group) => group.entries.length > 0);
  });

  /** Story output for the current component and args. */
  readonly rendered = computed<RenderedStory>(() => this.selected().render(this.args(), this.handlersFor(this.selected())));

  /** Args that differ from the active preset. */
  readonly dirty = computed(() => {
    const entry = this.selected();
    const preset = entry.presets.find((p) => p.id === this.presetId());
    const expected = { ...entry.baseArgs, ...(preset?.args ?? {}) };
    return Object.entries(this.args()).some(([key, value]) => value !== expected[key]);
  });

  private readonly handlers = new WeakMap<ComponentEntry, Record<string, (payload: unknown) => void>>();
  private eventSeq = 0;

  constructor() {
    this.readUrl();
    effect(() => {
      usePreset(PRESETS[this.theme()]);
      document.documentElement.classList.toggle('po-dark', this.scheme() === 'dark');
    });
    this.watchWidth();
    // Only the wide layout is remembered: drawers always start closed
    effect(() => {
      if (!this.compact()) writeFlag(CATALOG_KEY, this.catalogOpen());
    });
    effect(() => {
      if (!this.compact()) writeFlag(PANEL_KEY, this.panelOpen());
    });
    // A new page goes into the history (back and forward work); a new preset only replaces the entry
    effect(() => {
      const view = this.view();
      const url = new URL(location.href);
      for (const key of ['ds', 'c', 'p', 's', 'aem-section']) url.searchParams.delete(key);
      if (view.kind !== 'portal') url.searchParams.set('ds', this.ds());
      if (view.kind === 'foundations') url.searchParams.set('s', 'foundations');
      if (view.kind === 'section') url.searchParams.set('s', view.id);
      if (view.kind === 'component') {
        url.searchParams.set('c', this.selectedId());
        if (this.presetId() !== 'Default') url.searchParams.set('p', this.presetId());
      }
      if (this.ds() === 'aem' && this.aemPageSection() !== 'design') url.searchParams.set('aem-section', this.aemPageSection());
      if (pageKey(url) === pageKey(new URL(location.href))) history.replaceState(null, '', url);
      else history.pushState(null, '', url);
    });
    window.addEventListener('popstate', () => this.readUrl());
  }

  select(id: string): void {
    const entry = this.entries.find((e) => e.id === id);
    if (!entry) return;
    // Another component: measure its root again
    this.inspect.update((inspect) => ({ ...inspect, index: null, hover: null }));
    this.closeCatalogIfCompact();
    this.ds.set(entry.ds);
    this.view.set({ kind: 'component' });
    this.selectedId.set(entry.id);
    this.applyPreset('Default');
    this.events.set([]);
  }

  /** Switches design system and opens its home. */
  setDesignSystem(id: DesignSystemId): void {
    if (id === this.ds() && this.view().kind === 'home') return;
    this.ds.set(id);
    this.query.set('');
    this.goHome();
  }

  /** Selects a documentation area without leaving the current AEM page or component. */
  setAemPageSection(section: AemPageSectionId): void {
    this.aemPageSection.set(section);
  }

  /** General home: the design systems to choose from. */
  goPortal(): void {
    this.closeCatalogIfCompact();
    this.query.set('');
    this.view.set({ kind: 'portal' });
  }

  goHome(): void {
    this.closeCatalogIfCompact();
    this.view.set({ kind: 'home' });
  }

  /** Opens Foundations, scrolled to one of its sections when given. */
  openFoundations(section?: string): void {
    this.closeCatalogIfCompact();
    this.view.set({ kind: 'foundations' });
    this.foundationsTarget.set(section ? { id: section } : null);
  }

  openSection(id: CategoryId): void {
    this.closeCatalogIfCompact();
    const category = CATEGORIES.find((c) => c.id === id);
    if (category) this.ds.set(category.ds);
    this.view.set({ kind: 'section', id });
  }

  applyPreset(presetId: string): void {
    const entry = this.selected();
    const preset = entry.presets.find((p) => p.id === presetId) ?? entry.presets[0];
    this.presetId.set(preset?.id ?? 'Default');
    this.args.set({ ...entry.baseArgs, ...(preset?.args ?? {}) });
  }

  setArg(name: string, value: unknown): void {
    this.args.update((args) => ({ ...args, [name]: value }));
  }

  /** Back to the active preset values. */
  reset(): void {
    this.applyPreset(this.presetId());
  }

  logEvent(name: string, payload: unknown): void {
    const record: EventRecord = { id: ++this.eventSeq, name, time: Date.now(), payload: describe(payload) };
    this.events.update((events) => [record, ...events].slice(0, MAX_EVENTS));
  }

  clearEvents(): void {
    this.events.set([]);
  }

  private closeCatalogIfCompact(): void {
    if (this.compact()) this.catalogOpen.set(false);
  }

  closeDrawers(): void {
    this.catalogOpen.set(false);
    this.panelOpen.set(false);
  }

  /** Layout and preview device follow the window; the device can still be changed until the next breakpoint. */
  private watchWidth(): void {
    const compact = matchMedia(COMPACT_QUERY);
    const mobile = matchMedia(MOBILE_QUERY);
    const applyLayout = () => {
      this.compact.set(compact.matches);
      if (compact.matches) this.closeDrawers();
      else {
        this.catalogOpen.set(readFlag(CATALOG_KEY, true));
        this.panelOpen.set(readFlag(PANEL_KEY, true));
      }
    };
    const applyViewport = () => this.viewport.set(mobile.matches ? 'mobile' : compact.matches ? 'tablet' : 'auto');
    applyLayout();
    applyViewport();
    compact.addEventListener('change', () => {
      applyLayout();
      applyViewport();
    });
    mobile.addEventListener('change', applyViewport);
  }

  private handlersFor(entry: ComponentEntry): Record<string, (payload: unknown) => void> {
    let handlers = this.handlers.get(entry);
    if (!handlers) {
      handlers = Object.fromEntries(entry.events.map((event) => [event.name, (payload: unknown) => this.logEvent(event.name, payload)]));
      this.handlers.set(entry, handlers);
    }
    return handlers;
  }

  private readUrl(): void {
    const params = new URLSearchParams(location.search);
    this.ds.set(DESIGN_SYSTEMS.find((d) => d.id === params.get('ds'))?.id ?? 'prime-one');
    const aemSection = AEM_PAGE_SECTIONS.find((section) => section.id === params.get('aem-section'));
    this.aemPageSection.set(aemSection?.id ?? 'design');
    const id = params.get('c');
    const section = CATEGORIES.find((c) => c.id === params.get('s'));
    const entry = id ? this.entries.find((e) => e.id === id) : undefined;
    if (entry) {
      if (entry.id !== this.selectedId()) this.events.set([]);
      this.ds.set(entry.ds);
      this.selectedId.set(entry.id);
      this.view.set({ kind: 'component' });
    } else if (params.get('s') === 'foundations') {
      this.view.set({ kind: 'foundations' });
    } else if (section) {
      this.ds.set(section.ds);
      this.view.set({ kind: 'section', id: section.id });
    } else {
      this.view.set(params.has('ds') ? { kind: 'home' } : { kind: 'portal' });
    }
    this.applyPreset(params.get('p') ?? 'Default');
  }
}

/** The page a URL points to, ignoring the preset. */
function pageKey(url: URL): string {
  return `${url.searchParams.get('ds') ?? ''}|${url.searchParams.get('c') ?? ''}|${url.searchParams.get('s') ?? ''}|${url.searchParams.get('aem-section') ?? ''}`;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/** Short, cycle-safe summary of an event payload for the log. */
export function describe(payload: unknown, depth = 0): string {
  if (payload === null || payload === undefined) return '';
  if (typeof payload !== 'object') return String(payload);
  if (payload instanceof Event) {
    const target = payload.target as Element | null;
    return `${payload.type}${target?.tagName ? ` en <${target.tagName.toLowerCase()}>` : ''}`;
  }
  if (payload instanceof Date) return payload.toLocaleString('es-ES');
  if (Array.isArray(payload)) return depth > 1 ? `[${payload.length}]` : `[${payload.map((item) => describe(item, depth + 1)).join(', ')}]`;
  if (depth > 1) return '{…}';
  const entries = Object.entries(payload as Record<string, unknown>)
    .filter(([key, value]) => key !== 'originalEvent' && typeof value !== 'function')
    .slice(0, 6)
    .map(([key, value]) => `${key}: ${describe(value, depth + 1)}`);
  return `{ ${entries.join(', ')} }`.slice(0, 160);
}
