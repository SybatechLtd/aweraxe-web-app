/** Angular Imports */
import { Component, EventEmitter, OnDestroy, OnInit, Output, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { LucideAngularModule } from 'lucide-angular';

/** Custom Services */
import { AuthenticationService } from '../../authentication/authentication.service';
import { SettingsService } from 'app/settings/settings.service';
import { ThemingService } from 'app/shared/theme-toggle/theming.service';
import { ConfigurationWizardService } from '../../../configuration-wizard/configuration-wizard.service';

/** Custom Components */
import { ConfigurationWizardComponent } from '../../../configuration-wizard/configuration-wizard.component';
import { KeyboardShortcutsDialogComponent } from 'app/shared/keyboard-shortcuts-dialog/keyboard-shortcuts-dialog.component';

import { STANDALONE_SHARED_IMPORTS } from 'app/standalone-shared.module';
import { environment } from '../../../../environments/environment';
import { RESOURCE_ACTIONS, RIBBON_TABS } from './ribbon.generated';
import { RibbonCommand, RibbonGroup, RibbonTab } from './ribbon.model';

/** A command ready to render, with its link resolved against the active route. */
interface ResolvedCommand extends RibbonCommand {
  link: string[] | null;
}

/**
 * One horizontal slot in a ribbon group: either a single big tile or a column
 * of up to three small rows, matching the group layout on board 3.
 */
interface RibbonSlot {
  kind: 'tile' | 'stack';
  commands: ResolvedCommand[];
}

interface ResolvedGroup {
  caption: string;
  slots: RibbonSlot[];
}

/**
 * Ribbon component.
 *
 * The single command surface: 44px tab strip over a 118px body, as specified on
 * board 3 of designs/rebrand.pen. The tab follows the section you are in;
 * choosing one by hand sticks until you move to a different section.
 */
@Component({
  selector: 'mifosx-ribbon',
  templateUrl: './ribbon.component.html',
  styleUrls: ['./ribbon.component.scss'],
  imports: [
    ...STANDALONE_SHARED_IMPORTS,
    RouterLink,
    LucideAngularModule
  ]
})
export class RibbonComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private authenticationService = inject(AuthenticationService);
  private settingsService = inject(SettingsService);
  private themingService = inject(ThemingService);
  private configurationWizardService = inject(ConfigurationWizardService);

  /** Asks the shell to collapse or expand the navigation pane. */
  @Output() toggleNav = new EventEmitter<void>();

  /** Tabs the signed-in user has any permission to see. */
  tabs: RibbonTab[] = [];
  activeTabId = 'home';
  /** Collapsed hides the body and keeps only the tab strip, as Office does. */
  collapsed = false;
  groups: ResolvedGroup[] = [];

  /** The open screen's own Create / Import buttons, which lead every tab. */
  private actions: RibbonGroup | null = null;
  /** The tab the current URL selects, so a manual choice survives until the section changes. */
  private scopedTabId = 'home';
  /** Client currently in scope, for the commands that address one. */
  private clientId: string | null = null;
  private navigation$: Subscription;
  private permissions: string[] = [];

  ngOnInit(): void {
    const credentials = this.authenticationService.getCredentials();
    this.permissions = credentials?.permissions ?? [];
    this.tabs = RIBBON_TABS.map((tab) => this.permit(tab)).filter((tab) => tab.groups.length > 0);

    this.syncToUrl(this.router.url);
    this.navigation$ = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.syncToUrl(event.urlAfterRedirects));
  }

  ngOnDestroy(): void {
    this.navigation$?.unsubscribe();
  }

  /** Drops commands and groups the user has no permission for. */
  private permit(tab: RibbonTab): RibbonTab {
    if (!this.allowed(tab.permission)) {
      return { ...tab, groups: [] };
    }
    const groups = tab.groups
      .map((group: RibbonGroup) => ({
        ...group,
        commands: group.commands.filter((command) => this.allowed(command.permission))
      }))
      .filter((group) => group.commands.length > 0);
    return { ...tab, groups };
  }

  /** Same grant rules as the hasPermission directive. */
  private allowed(permission?: string): boolean {
    if (!permission) {
      return true;
    }
    if (this.permissions.includes('ALL_FUNCTIONS')) {
      return true;
    }
    if (permission.startsWith('READ_') && this.permissions.includes('ALL_FUNCTIONS_READ')) {
      return true;
    }
    return this.permissions.includes(permission);
  }

  /**
   * The Create / Import buttons belonging to the screen that is open.
   *
   * A page's actions hold for the tabs underneath it: the buttons declared on
   * the client record are the ones you want at /clients/3/general too, so a
   * pattern matches a prefix of the URL rather than the whole of it.
   * RESOURCE_ACTIONS is generated longest-route-first, so the first hit is the
   * most specific: /products/charges wins over /products.
   *
   * A ':param' segment matches a record id only -- digits, as the rest of the
   * shell reads them. Letting it match anything would make /clients/create look
   * like the client whose id is 'create' and offer that record's commands.
   */
  private contextual(path: string): RibbonGroup | null {
    const segments = path.split('/').filter(Boolean);
    const match = RESOURCE_ACTIONS.find(
      (entry) =>
        entry.route.length <= segments.length &&
        entry.route.every((segment, i) =>
          segment.startsWith(':') ? /^\d+$/.test(segments[i]) : segment === segments[i]
        )
    );
    if (!match) {
      return null;
    }

    const commands = match.commands
      .map((command) => ({
        ...command,
        /* The generated route carries the parameter names the page declares;
           the open URL carries their values. */
        route: command.route?.map((segment, i) => (segment.startsWith(':') ? (segments[i] ?? segment) : segment))
      }))
      .filter((command) => this.allowed(command.permission));

    return commands.length ? { caption: 'labels.menus.Actions', commands } : null;
  }

  /** Picks the contextual tab for a URL and re-resolves the commands against it. */
  private syncToUrl(url: string): void {
    const path = url.split('?')[0];
    const clientMatch = path.match(/\/clients\/(\d+)/);
    this.clientId = clientMatch ? clientMatch[1] : null;
    this.actions = this.contextual(path);

    let best: RibbonTab | undefined;
    let bestLength = 0;
    for (const tab of this.tabs) {
      for (const scope of tab.scope ?? []) {
        if ((path === scope || path.startsWith(scope + '/')) && scope.length > bestLength) {
          best = tab;
          bestLength = scope.length;
        }
      }
    }

    const scoped = best?.id ?? 'home';
    if (scoped !== this.scopedTabId) {
      this.scopedTabId = scoped;
      this.activeTabId = scoped;
    }
    if (!this.tabs.some((tab) => tab.id === this.activeTabId)) {
      /* Off any section the tabs claim -- /home, /navigation -- the bar opens
         on the first real tab. The backstage is somewhere you go, not somewhere
         you land. */
      this.activeTabId = (this.tabs.find((tab) => !tab.backstage) ?? this.tabs[0])?.id;
    }
    this.resolve();
  }

  /** Clicking the active tab collapses the body; clicking another switches to it. */
  selectTab(tab: RibbonTab): void {
    if (this.activeTabId === tab.id) {
      this.collapsed = !this.collapsed;
      return;
    }
    this.activeTabId = tab.id;
    this.collapsed = false;
    this.resolve();
  }

  /** Turns the active tab's commands into tiles and three-high stacks. */
  private resolve(): void {
    const tab = this.tabs.find((entry) => entry.id === this.activeTabId);

    /* The screen's own actions lead, and are not repeated further along the
       bar: Create Client belongs either to the Clients group or to the group
       in front of it, never to both. */
    const led = new Set((this.actions?.commands ?? []).map((command) => command.route?.join('/')));
    const groups: RibbonGroup[] = [
      ...(this.actions ? [this.actions] : []),
      ...(tab?.groups ?? []).map((group) => ({
        caption: group.caption,
        commands: group.commands.filter((command) => !led.has(command.route?.join('/')))
      }))
    ];

    this.groups = groups
      .map((group) => ({
        caption: group.caption,
        slots: this.slot(group.commands.filter((command) => this.inScope(command)).map((c) => this.link(c)))
      }))
      .filter((group) => group.slots.length > 0);
  }

  /**
   * A command addressing a record only exists while that record is open. This
   * is Office's contextual-tab rule: the commands appear when the object does,
   * rather than sitting there greyed out. A group left with nothing drops out
   * with them.
   */
  private inScope(command: RibbonCommand): boolean {
    return !command.route?.includes(':clientId') || !!this.clientId;
  }

  /** Substitutes the record in scope into the route. */
  private link(command: RibbonCommand): ResolvedCommand {
    if (!command.route) {
      return { ...command, link: null };
    }
    return {
      ...command,
      link: command.route.map((segment) => (segment === ':clientId' ? this.clientId : segment))
    };
  }

  private slot(commands: ResolvedCommand[]): RibbonSlot[] {
    const slots: RibbonSlot[] = [];
    for (const command of commands) {
      if (command.size === 'big') {
        slots.push({ kind: 'tile', commands: [command] });
        continue;
      }
      const last = slots[slots.length - 1];
      if (last?.kind === 'stack' && last.commands.length < 3) {
        last.commands.push(command);
      } else {
        slots.push({ kind: 'stack', commands: [command] });
      }
    }
    return slots;
  }

  /** Runs the commands that act on the session rather than navigating. */
  run(command: ResolvedCommand): void {
    switch (command.action) {
      case 'refresh': {
        const url = this.router.url;
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => this.router.navigateByUrl(url));
        break;
      }
      case 'search':
        this.router.navigate(['/search']);
        break;
      case 'shortcuts':
        this.dialog.open(KeyboardShortcutsDialogComponent);
        break;
      case 'toggle-nav':
        this.toggleNav.emit();
        break;
      case 'theme': {
        const dark = !this.settingsService.themeDarkEnabled;
        this.settingsService.setThemeDarkEnabled(dark);
        this.themingService.setDarkMode(dark);
        break;
      }
      case 'print':
        window.print();
        break;
      case 'wizard':
        this.openConfigurationWizard();
        break;
      case 'logout':
        this.authenticationService.logout().subscribe({
          complete: () => this.router.navigate(['/login'], { replaceUrl: true }),
          error: () => this.router.navigate(['/login'], { replaceUrl: true })
        });
        break;
      case 'help':
        window.open(environment.helpUrl, '_blank');
        break;
      default:
        break;
    }
  }

  /**
   * The wizard's six buttons each close the dialog with the tour they want
   * started; the caller is what turns that answer into a destination. Opening
   * the dialog without subscribing leaves every button doing nothing.
   */
  private openConfigurationWizard(): void {
    const destinations: Record<number, [keyof ConfigurationWizardService, string]> = {
      1: [
        'showToolbar',
        '/home'
      ],
      2: [
        'showCreateOffice',
        '/organization'
      ],
      3: [
        'showDatatables',
        '/system'
      ],
      4: [
        'showChartofAccounts',
        '/accounting'
      ],
      5: [
        'showCharges',
        '/products'
      ],
      6: [
        'showManageFunds',
        '/organization'
      ]
    };

    this.dialog
      .open(ConfigurationWizardComponent, {})
      .afterClosed()
      .subscribe((response: { show: number } | undefined) => {
        const destination = destinations[response?.show ?? 0];
        if (!destination) {
          return;
        }
        const [
          flag,
          route
        ] = destination;
        (this.configurationWizardService[flag] as boolean) = true;
        if (flag === 'showToolbar') {
          this.router.routeReuseStrategy.shouldReuseRoute = () => false;
          this.router.onSameUrlNavigation = 'reload';
        }
        this.router.navigate([route]);
      });
  }
}
