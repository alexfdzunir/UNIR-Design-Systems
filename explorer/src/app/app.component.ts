import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CanvasComponent } from './canvas/canvas.component';
import { ControlsPanelComponent } from './controls/controls-panel.component';
import { ExplorerState } from './explorer-state';
import { NavbarComponent } from './navbar/navbar.component';
import { AemFoundationsComponent } from './pages/aem-foundations.component';
import { AemPageDocsComponent } from './pages/aem-page-docs.component';
import { FoundationsComponent } from './pages/foundations.component';
import { HomeComponent } from './pages/home.component';
import { PortalComponent } from './pages/portal.component';
import { SectionComponent } from './pages/section.component';
import { SidebarComponent } from './sidebar/sidebar.component';

/**
 * Global navbar on top of three columns: catalogue, stage, controls. The side columns collapse, and on
 * narrow windows they become drawers over the stage. The stage shows the home, a section overview or the
 * live component; the controls only exist for a component.
 */
@Component({
  selector: 'po-root',
  imports: [NavbarComponent, SidebarComponent, CanvasComponent, ControlsPanelComponent, HomeComponent, PortalComponent, FoundationsComponent, AemFoundationsComponent, AemPageDocsComponent, SectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'po-shell',
    // The general home has no catalogue: it only picks a design system
    '[class.po-shell--catalog-closed]': "!state.catalogOpen() || state.view().kind === 'portal'",
    '[class.po-shell--panel-closed]': '!panelShown()',
    '[class.po-shell--compact]': 'state.compact()',
    '(document:keydown.escape)': 'state.compact() && state.closeDrawers()',
  },
  template: `
    <po-navbar class="po-shell__navbar" />
    <div class="po-shell__side po-shell__side--catalog" [attr.inert]="state.catalogOpen() && state.view().kind !== 'portal' ? null : ''">
      <po-sidebar />
    </div>
    @switch (state.view().kind) {
      @case ('portal') {
        <po-portal class="po-shell__stage" />
      }
      @case ('home') {
        <po-home class="po-shell__stage" />
      }
      @case ('foundations') {
        @if (state.ds() === 'aem') {
          <po-aem-foundations class="po-shell__stage" />
        } @else {
          <po-foundations class="po-shell__stage" />
        }
      }
      @case ('section') {
        <po-section class="po-shell__stage" />
      }
      @default {
        @if (state.hasAemPageDocumentation() && state.aemPageSection() !== 'design') {
          <po-aem-page-docs class="po-shell__stage" />
        } @else {
          <po-canvas class="po-shell__stage" />
        }
      }
    }
    @if (state.compact() && (state.catalogOpen() || panelShown())) {
      <div class="po-shell__backdrop" aria-hidden="true" (click)="state.closeDrawers()"></div>
    }
    <div class="po-shell__side po-shell__side--panel" [attr.inert]="panelShown() ? null : ''">
      <po-controls-panel />
    </div>
  `,
})
export class AppComponent {
  protected readonly state = inject(ExplorerState);
  protected readonly panelShown = computed(() => this.state.panelOpen() && this.state.hasControls());
}
