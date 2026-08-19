#!/usr/bin/env node
/**
 * Generates the ribbon from the app's own navigation, so the console has one
 * list of destinations rather than two.
 *
 *   tabs     <- the top menu items          (tools/ribbon/top-menu.json)
 *   groups   <- their children              (same file)
 *   commands <- the children's landing-page tiles, read out of the templates
 *   actions  <- each page's `div.action-button` buttons, keyed by that page's
 *               route, so the ribbon can lead with the Create/Import buttons
 *               belonging to whatever screen is open
 *
 * Routes, labels, icons and permissions are all taken from the markup that
 * already renders them. Nothing here decides what a command is called or what
 * it is allowed to do -- that stays wherever the app already said it.
 *
 * Run with `npm run ribbon:generate`; the output is committed.
 */

const fs = require('fs');
const path = require('path');
const prettier = require('prettier');

const ROOT = path.resolve(__dirname, '../..');
const APP = path.join(ROOT, 'src/app');
const OUT = path.join(APP, 'core/shell/ribbon/ribbon.generated.ts');
const SEED = path.join(__dirname, 'top-menu.json');

const warnings = [];
const warn = (message) => warnings.push(message);

/* ------------------------------------------------------------------ *
 * Icons: the templates draw FontAwesome, the console draws Lucide.
 * ------------------------------------------------------------------ */

const FA_TO_LUCIDE = {
  anchor: 'anchor',
  archive: 'archive',
  book: 'book-open',
  briefcase: 'briefcase',
  building: 'building-2',
  calendar: 'calendar',
  'calendar-alt': 'calendar',
  'chart-bar': 'chart-column',
  check: 'check',
  'chevron-right': 'chevron-right',
  clock: 'clock',
  cog: 'settings',
  cogs: 'settings',
  'dollar-sign': 'circle-dollar-sign',
  download: 'download',
  edit: 'pencil',
  envelope: 'mail',
  eye: 'eye',
  'file-alt': 'file-text',
  'file-word': 'file-text',
  'hand-holding-usd': 'hand-coins',
  info: 'info',
  key: 'key',
  link: 'link',
  list: 'list',
  'list-ul': 'list',
  lock: 'lock',
  'money-bill-alt': 'banknote',
  'money-check': 'wallet',
  plus: 'plus',
  'question-circle': 'circle-question-mark',
  random: 'shuffle',
  road: 'route',
  search: 'search',
  'sign-out-alt': 'log-out',
  sitemap: 'network',
  sync: 'refresh-cw',
  table: 'table',
  trash: 'trash-2',
  university: 'landmark',
  upload: 'upload',
  user: 'user',
  'user-tie': 'user-round',
  users: 'users'
};

const FALLBACK_ICON = 'circle-dot';
const unmappedIcons = new Set();

function lucide(faName) {
  if (!faName) {
    return FALLBACK_ICON;
  }
  const mapped = FA_TO_LUCIDE[faName];
  if (!mapped) {
    unmappedIcons.add(faName);
    return FALLBACK_ICON;
  }
  return mapped;
}

/* ------------------------------------------------------------------ *
 * Small parsing helpers. The templates are hand-written but uniform:
 * every tile and every action button follows the same shape.
 * ------------------------------------------------------------------ */

const TRANSLATE_KEY = /\{\{\s*'([^']+)'\s*\|\s*translate\s*\}\}/g;
const PERMISSION = /\*mifosxHasPermission="'([^']+)'"/;
const FA_ICON = /<fa-icon\s[^>]*icon="([^"]+)"/;

/** Every *.html under src/app. */
function templates(dir = APP, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      templates(full, found);
    } else if (entry.name.endsWith('.html')) {
      found.push(full);
    }
  }
  return found;
}

/**
 * `[routerLink]="['a', 'b']"` -> { segments: ['a', 'b'], absolute: false }.
 *
 * The leading slash matters and does not survive splitting on '/', so it is
 * read off the first part before the segments are flattened: the offices page
 * links Import with `['/organization', 'bulk-import', 'Offices']`, which
 * replaces the current URL rather than hanging off it.
 */
function routerLink(markup) {
  const match = markup.match(/\[routerLink\]="\[([^\]]*)\]"/);
  if (!match) {
    return null;
  }
  const parts = match[1]
    .split(',')
    .map((part) => part.trim().replace(/^'|'$/g, ''))
    .filter(Boolean);

  return {
    absolute: parts[0]?.startsWith('/') ?? false,
    segments: parts.flatMap((part) => part.split('/')).filter(Boolean)
  };
}

/**
 * Resolves a template's link against the page's own URL, the way the router
 * does: an absolute link stands alone, '..' climbs, everything else descends.
 */
function resolve(base, link) {
  if (link.absolute) {
    return link.segments;
  }
  const out = base.slice();
  for (const segment of link.segments) {
    if (segment === '..') {
      out.pop();
    } else if (segment !== '.') {
      out.push(segment);
    }
  }
  return out;
}

/**
 * The label of a tile or button is the first translated string in it that is
 * not the grey explanation line. Some tiles wrap the label in `<div matLine>`
 * and some in a bare `<div>`, so keying off matLine picks the wrong one.
 */
function label(markup) {
  const withoutExplanations = markup.replace(/<p[^>]*class="menu-explanation"[\s\S]*?<\/p>/g, '');
  TRANSLATE_KEY.lastIndex = 0;
  const match = TRANSLATE_KEY.exec(withoutExplanations);
  return match ? match[1] : null;
}

/* ------------------------------------------------------------------ *
 * Landing-page tiles -> a group's commands.
 * ------------------------------------------------------------------ */

function tiles(file, base) {
  const html = fs.readFileSync(file, 'utf8');
  const commands = [];
  const skipped = [];

  for (const block of html.split(/<mat-list-item/).slice(1)) {
    const item = block.split('</mat-list-item>')[0];
    const start = item.indexOf('menu-left-section');
    if (start < 0) {
      continue;
    }
    const left = item.slice(start);
    const text = label(left);
    const link = routerLink(left.slice(0, left.indexOf('menu-right-section') + 1 || undefined));

    if (!text) {
      continue;
    }
    if (!link) {
      // Tiles with no route are the ones the app itself renders inert
      // (`disabled-item`); they lead nowhere today, so they lead nowhere here.
      skipped.push(text);
      continue;
    }

    commands.push({
      label: text,
      icon: lucide((left.match(FA_ICON) || [])[1]),
      size: 'small',
      route: resolve(base, link),
      permission: (item.match(PERMISSION) || [])[1]
    });
  }

  if (skipped.length) {
    warn(`${path.relative(ROOT, file)}: ${skipped.length} tile(s) have no route, skipped: ${skipped.join(', ')}`);
  }
  return commands;
}

/* ------------------------------------------------------------------ *
 * Route resolution: which URL shows a given component?
 * ------------------------------------------------------------------ */

/**
 * The template a component class renders.
 *
 * Resolved through the routing module's own import statements rather than by
 * class name: the app has several `GeneralTabComponent`s and several
 * `TransactionsTabComponent`s, and keying a global map on the bare class name
 * silently hands all of them the same template.
 */
function templateOf(componentFile) {
  for (const candidate of [
    componentFile,
    componentFile + '.ts'
  ]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      const source = fs.readFileSync(candidate, 'utf8');
      const template = source.match(/templateUrl:\s*'([^']+)'/);
      return template ? path.resolve(path.dirname(candidate), template[1]) : null;
    }
  }
  return null;
}

/** class name -> the file it is imported from, for one routing module. */
function importsOf(file) {
  const source = fs.readFileSync(file, 'utf8');
  const map = new Map();
  const statement = /import\s*\{([^}]*)\}\s*from\s*'(\.[^']*)'/g;
  let match;
  while ((match = statement.exec(source))) {
    const target = path.resolve(path.dirname(file), match[2]);
    for (const name of match[1].split(',')) {
      const cleaned = name
        .trim()
        .split(/\s+as\s+/)
        .pop()
        .trim();
      if (cleaned) {
        map.set(cleaned, target);
      }
    }
  }
  return map;
}

/**
 * Walks a routing module tracking brace depth, so each `component:` picks up
 * the `path:` of its own route object and of every route object enclosing it.
 * Cheaper and far less brittle than trying to evaluate the module.
 */
function routesOf(file) {
  const source = fs.readFileSync(file, 'utf8');
  const found = [];
  const pathAtDepth = new Map();
  let depth = 0;

  const here = () =>
    [...pathAtDepth.entries()]
      .sort((a, b) => a[0] - b[0])
      .flatMap(
        ([
          ,
          value
        ]) => value.split('/')
      )
      .filter(Boolean);

  const token = /(\{|\}|\[|\]|path:\s*'([^']*)'|component:\s*(\w+)|import\('([^']+)'\))/g;
  let match;
  while ((match = token.exec(source))) {
    const text = match[1];
    if (text === '{' || text === '[') {
      depth++;
    } else if (text === '}' || text === ']') {
      for (const key of [...pathAtDepth.keys()]) {
        if (key >= depth) {
          pathAtDepth.delete(key);
        }
      }
      depth--;
    } else if (match[2] !== undefined) {
      pathAtDepth.set(depth, match[2]);
    } else if (match[3] !== undefined) {
      found.push({ component: match[3], route: here() });
    } else if (match[4] !== undefined) {
      /* A lazily mounted module: its own routes are rooted at '', so the app
         serves them under this path. Recorded so the route check below knows
         /clients/3/loans-accounts/create is real. */
      mounts.push({ prefix: here(), module: path.resolve(path.dirname(file), match[4]) });
    }
  }

  /*
   * A module may mount its routes through a variable rather than inline --
   * users-routing.module.ts picks between the Mifos and Zitadel route arrays
   * and hangs the winner under 'appusers'. Scanning cannot follow the
   * reference, so the routes come back rootless; the mount path puts them back
   * where the router actually has them.
   */
  const mount = source.match(/path:\s*'([^']+)'[\s\S]{0,200}?children:\s*([A-Za-z_]\w*)\s*[,\n}]/);
  if (mount) {
    const prefix = mount[1].split('/').filter(Boolean);
    return found.map(({ component, route }) =>
      route.slice(0, prefix.length).join('/') === prefix.join('/') ? { component, route } : { component, route: [
              ...prefix,
              ...route
            ] }
    );
  }
  return found;
}

/** Every route pattern the router actually serves, for the self-check below. */
const known = [];
/** Lazily mounted modules: where each one hangs, and which module it is. */
const mounts = [];
/** Routes each routing module declares, before any mount is applied. */
const routesByFile = new Map();

/** template path -> the shortest URL that shows it. */
function routeIndex() {
  const templateOfComponent = new Map();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/-routing\.module\.ts$/.test(entry.name)) {
        const imports = importsOf(full);
        routesByFile.set(full, routesOf(full));
        templateOfComponent.set(full, imports);
      }
    }
  };
  walk(APP);

  /*
   * A lazy module declares its routes rooted at '' -- ':loanId', 'create' --
   * which are not URLs the app serves on their own. Every such module gets its
   * routes rewritten to the place its parent mounts it; a module mounted more
   * than once (a loan hangs off both a client and a group) yields one URL per
   * mount, and the shortest is the one a page is indexed under.
   */
  const lazy = new Map();
  for (const mount of mounts) {
    for (const [
      file,
      declared
    ] of routesByFile) {
      if (path.dirname(file) !== path.dirname(mount.module)) {
        continue;
      }
      const mounted = declared.map(({ component, route }) => ({
        component,
        route: [
          ...mount.prefix,
          ...route
        ]
      }));
      lazy.set(file, [
        ...(lazy.get(file) ?? []),
        ...mounted
      ]);
    }
  }

  /* Rootless declarations replaced by their mounted forms. */
  for (const [
    file,
    mounted
  ] of lazy) {
    routesByFile.set(file, mounted);
  }
  for (const declared of routesByFile.values()) {
    known.push(...declared.map(({ route }) => route));
  }

  const index = new Map();
  for (const [
    file,
    declared
  ] of routesByFile) {
    const imports = templateOfComponent.get(file);
    for (const { component, route } of declared) {
      const source = imports.get(component);
      const template = source && templateOf(source);
      if (!template) {
        continue;
      }
      // The shortest route wins: a component mounted in several places is
      // most recognisable at its own page.
      const existing = index.get(template);
      if (!existing || route.length < existing.length) {
        index.set(template, route);
      }
    }
  }
  return index;
}

/* ------------------------------------------------------------------ *
 * `div.action-button` -> the contextual first group of the ribbon.
 * ------------------------------------------------------------------ */

/**
 * The buttons that make something: Create, Add, Import, Define, New.
 *
 * Matching on the label rather than on the container is what makes this
 * reliable -- the pages wrap these buttons in `div.action-button`,
 * `div.in-block`, or nothing at all, but they all name them the same way. It
 * also keeps Back, Edit and View off the ribbon, which belong to the record in
 * front of you rather than to the resource.
 */
const CREATES = /^labels\.(buttons|text)\.(Create|Add|Import|Define|New)\b/;

function actionButtons(file, base) {
  // Popovers and dialogs live in ng-templates; their buttons drive the tour,
  // not the resource.
  const html = fs.readFileSync(file, 'utf8').replace(/<ng-template[\s\S]*?<\/ng-template>/g, '');

  const commands = [];
  for (const block of html.split(/<button/).slice(1)) {
    const end = block.indexOf('</button>');
    if (end < 0) {
      continue;
    }
    const button = block.slice(0, end);
    const text = label(button);
    if (!text || !CREATES.test(text)) {
      continue;
    }
    // Buttons that call back into their own component cannot be driven from
    // the ribbon; they stay on the page where their handler lives.
    const link = routerLink(button);
    if (!link) {
      continue;
    }

    commands.push({
      label: text,
      icon: lucide((button.match(FA_ICON) || [])[1]),
      size: 'big',
      route: resolve(base, link),
      permission: (button.match(PERMISSION) || [])[1]
    });
  }
  return commands;
}

/* ------------------------------------------------------------------ *
 * Assembly.
 * ------------------------------------------------------------------ */

function build() {
  const seed = JSON.parse(fs.readFileSync(SEED, 'utf8'));
  const templateRoute = routeIndex();

  /* Every page that carries a Create/Import row, keyed by its route. */
  const actions = [];
  for (const file of templates()) {
    const route = templateRoute.get(file);
    // A template with no route of its own is a fragment reused inside other
    // pages; its buttons already belong to whichever route embeds it.
    const commands = route ? actionButtons(file, route) : [];
    if (!commands.length) {
      if (!route && CREATES.test(label(fs.readFileSync(file, 'utf8')) ?? '')) {
        warn(`${path.relative(ROOT, file)}: has create buttons but no route of its own, skipped`);
      }
      continue;
    }
    actions.push({ route, commands });
  }
  // Longest route first, so /products/charges beats /products when matching.
  actions.sort((a, b) => b.route.length - a.route.length);

  const actionsFor = (route) =>
    actions.find((entry) => entry.route.length === route.length && entry.route.every((s, i) => s === route[i]))
      ?.commands ?? [];

  /* Tabs. */
  const tabs = seed.tabs.map((tab) => {
    const groups = [];
    /** Children that contribute nothing but their own link. */
    const bare = [];
    const scope = [];

    for (const child of tab.children) {
      const route = child.route ? child.route.split('/').filter(Boolean) : undefined;
      if (route) {
        scope.push('/' + route.join('/'));
      }

      /* A child with a page of tiles becomes a group of those tiles. */
      if (child.landing) {
        groups.push({ caption: child.label, commands: tiles(path.join(APP, child.landing), route) });
        continue;
      }

      const link = {
        label: child.label,
        icon: lucide(child.icon),
        size: 'small',
        route,
        action: child.action,
        permission: child.permission
      };

      /* Otherwise the group is the destination plus that page's own buttons --
         Users becomes [Users, Create User] rather than a caption over one row. */
      const own = route ? actionsFor(route).map((command) => ({ ...command, size: 'small' })) : [];
      if (own.length) {
        groups.push({ caption: child.label, commands: [
            link,
            ...own
          ] });
      } else {
        bare.push(link);
      }
    }

    /* Children with nothing but a link would each print a caption over a single
       row. They read as one list, which is what the menu they came from was. */
    if (bare.length) {
      groups.unshift({ caption: tab.label, commands: bare });
    }

    return {
      id: tab.id,
      label: tab.label,
      backstage: tab.backstage,
      permission: tab.permission,
      scope,
      groups: groups.filter((group) => group.commands.length)
    };
  });

  return { tabs, actions };
}

/* ------------------------------------------------------------------ *
 * Self-check: every route the ribbon offers must be one the router serves.
 * ------------------------------------------------------------------ */

/**
 * The hand-written ribbon this replaces pointed Periodic Accruals at
 * '/accounting/periodic-accrual-accounting', a route that does not exist --
 * the command looked fine and went nowhere. Deriving the routes makes that
 * unlikely; checking them makes it loud.
 */
function checkRoutes({ tabs, actions }) {
  /* The first segment must match literally: it names the section, and a
     pattern parameter standing in for it would wave through anything. */
  const serves = (route) =>
    known.some(
      (pattern) =>
        pattern.length === route.length &&
        pattern[0] === route[0] &&
        pattern.every((segment, i) => segment.startsWith(':') || route[i].startsWith(':') || segment === route[i])
    );

  const seen = new Set();
  const check = (command, where) => {
    if (!command.route) {
      return;
    }
    const url = '/' + command.route.join('/');
    if (seen.has(url) || serves(command.route)) {
      seen.add(url);
      return;
    }
    seen.add(url);
    warn(`${where}: ${url} matches no route in the app -- the command would go nowhere`);
  };

  for (const tab of tabs) {
    for (const group of tab.groups) {
      for (const command of group.commands) {
        check(command, `${tab.id} / ${group.caption}`);
      }
    }
  }
  for (const entry of actions) {
    for (const command of entry.commands) {
      check(command, `actions on /${entry.route.join('/')}`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * Emit.
 * ------------------------------------------------------------------ */

const json = (value) => JSON.stringify(value, (_, v) => (v === undefined ? undefined : v), 2);

async function emit({ tabs, actions }) {
  const header = `/**
 * GENERATED FILE -- DO NOT EDIT.
 *
 * Produced by tools/ribbon/generate.js from the app's own navigation:
 *   tabs and groups   <- tools/ribbon/top-menu.json (the Mifos X top menu)
 *   group commands    <- the landing-page tiles those menu items point at
 *   RESOURCE_ACTIONS  <- each page's own Create/Import buttons
 *
 * Re-run \`npm run ribbon:generate\` after changing a menu, a landing page or a
 * page's action buttons. Editing this file by hand puts the ribbon back out of
 * step with the pages it is supposed to mirror, which is the whole thing it
 * exists to avoid.
 */
import { RibbonTab, ResourceActions } from './ribbon.model';

/** One tab per top menu item, one group per child of that item. */
export const RIBBON_TABS: RibbonTab[] = ${json(tabs)};

/**
 * The Create / Import buttons each page carries, keyed by that page's route.
 * The ribbon matches the open URL against these longest-first and leads with
 * the winner, so the commands on the bar are the ones the screen already has.
 */
export const RESOURCE_ACTIONS: ResourceActions[] = ${json(actions)};
`;
  /* Formatted the way the repo formats everything else, so a regenerated file
     is byte-identical to the committed one and `npm run lint` stays quiet. */
  const options = await prettier.resolveConfig(OUT);
  fs.writeFileSync(OUT, await prettier.format(header, { ...options, filepath: OUT }));
}

const model = build();
checkRoutes(model);

const commandCount = model.tabs.reduce((n, tab) => n + tab.groups.reduce((m, g) => m + g.commands.length, 0), 0);
console.log(
  `ribbon: ${model.tabs.length} tabs, ${model.tabs.reduce((n, t) => n + t.groups.length, 0)} groups, ${commandCount} commands`
);
for (const tab of model.tabs) {
  console.log(
    `  ${tab.label.replace('labels.menus.', '').padEnd(14)} ${tab.groups.map((g) => `${g.caption.replace(/labels\.\w+\./, '')}(${g.commands.length})`).join(' ')}`
  );
}
console.log(`ribbon: ${model.actions.length} pages contribute action buttons`);
if (unmappedIcons.size) {
  warn(
    `no Lucide mapping for FontAwesome icon(s): ${[...unmappedIcons].sort().join(', ')} -- fell back to '${FALLBACK_ICON}'`
  );
}
for (const message of warnings) {
  console.warn(`  ! ${message}`);
}
emit(model).then(() => console.log(`ribbon: wrote ${path.relative(ROOT, OUT)}`));
