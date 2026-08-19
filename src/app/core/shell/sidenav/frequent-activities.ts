/** Destinations the navigation pane can surface as recently-used shortcuts.
 *
 *  `icon` is the FontAwesome name the pane used before the rebrand; `lucide`
 *  is the Lucide name board 4 moves the console to. Both are kept while the
 *  page bodies still draw FontAwesome. */
export const frequentActivities: any[] = [
  {
    path: '/clients',
    icon: 'user',
    lucide: 'users',
    toolTip: 'Clients'
  },
  {
    path: '/groups',
    icon: 'users',
    lucide: 'users-round',
    toolTip: 'Groups'
  },
  {
    path: '/centers',
    icon: 'building',
    lucide: 'network',
    toolTip: 'Centers'
  },
  {
    path: '/accounting',
    icon: 'money-bill-alt',
    lucide: 'book-open',
    toolTip: 'Accounting'
  },
  {
    path: '/reports',
    icon: 'chart-bar',
    lucide: 'chart-column',
    toolTip: 'Reports'
  },
  {
    path: '/appusers',
    icon: 'users',
    lucide: 'user',
    toolTip: 'Users'
  },
  {
    path: '/organization',
    icon: 'id-badge',
    lucide: 'building-2',
    toolTip: 'Organization'
  },
  {
    path: '/system',
    icon: 'cog',
    lucide: 'wrench',
    toolTip: 'System'
  },
  {
    path: '/products',
    icon: 'book',
    lucide: 'package',
    toolTip: 'Products'
  },
  {
    path: '/templates',
    icon: 'address-card',
    lucide: 'file-text',
    toolTip: 'Templates'
  }
];
