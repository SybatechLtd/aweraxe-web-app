/** Ribbon model.
 *
 *  Board 4 of designs/rebrand.pen: "Replace scattered mat-raised-buttons with a
 *  ribbon per section -- actions currently sit wherever there was room. A
 *  ribbon gives every screen the same command surface."
 *
 *  A tab holds groups; a group holds commands. Commands are either big tiles
 *  (92x82, 30px icon over a two-line label) or small rows (26px, 16px icon
 *  beside a one-line label) that stack three to a column.
 */

/** Things the ribbon does itself rather than by navigating. */
export type RibbonAction =
  | 'refresh'
  | 'search'
  | 'shortcuts'
  | 'toggle-nav'
  | 'theme'
  | 'print'
  | 'wizard'
  | 'logout'
  | 'help';

export interface RibbonCommand {
  /** Translation key. */
  label: string;
  /** Lucide icon name, kebab-case. */
  icon: string;
  /** 'big' renders a tile, 'small' a row inside a three-high stack. */
  size: 'big' | 'small';
  /**
   * Router link. A ':clientId' segment is substituted from the active route;
   * if the route has no such parameter the command renders disabled rather
   * than navigating somewhere that does not exist.
   */
  route?: string[];
  /** Opened in a new tab. */
  href?: string;
  /** Handled by the ribbon component. */
  action?: RibbonAction;
  /** Fineract permission required for the command to appear at all. */
  permission?: string;
}

export interface RibbonGroup {
  /** Translation key for the caption printed under the group. */
  caption: string;
  commands: RibbonCommand[];
}

/**
 * The Create / Import buttons one page carries, with the route that page is at.
 *
 * The ribbon leads with the entry matching the open URL, so the commands on the
 * bar are the ones the screen itself offers rather than a second list of them.
 */
export interface ResourceActions {
  /** Route segments, ':clientId'-style parameters included. */
  route: string[];
  commands: RibbonCommand[];
}

export interface RibbonTab {
  id: string;
  /** Translation key. */
  label: string;
  /** Permission the whole tab needs, as the toolbar menu it came from used. */
  permission?: string;
  /**
   * The backstage tab. Painted brand-filled with a white label, as File is in
   * Office -- it holds what you do to the session rather than to the record.
   */
  backstage?: boolean;
  /**
   * URL prefixes that make this tab the one selected on arrival. The longest
   * matching prefix wins, so '/clients' loses to '/clients/3/loans-accounts'
   * only if a tab claims the longer path.
   */
  scope?: string[];
  groups: RibbonGroup[];
}
