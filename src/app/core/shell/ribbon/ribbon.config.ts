/** The command surface, one tab per section.
 *
 *  Every route here exists in the app's routing modules -- the ribbon replaces
 *  the toolbar menus and the per-page button rows, it does not invent
 *  destinations. Commands that need a record in scope use ':clientId', which is
 *  read off the active route; without one they render disabled.
 */
import { RibbonTab } from './ribbon.model';

export const RIBBON_TABS: RibbonTab[] = [
  {
    id: 'file',
    label: 'labels.menus.File',
    backstage: true,
    groups: [
      {
        caption: 'labels.menus.New',
        commands: [
          {
            label: 'labels.menus.Client',
            icon: 'user-plus',
            size: 'big',
            route: [
              '/clients',
              'create'
            ],
            permission: 'CREATE_CLIENT'
          },
          {
            label: 'labels.menus.Group',
            icon: 'users',
            size: 'big',
            route: [
              '/groups',
              'create'
            ],
            permission: 'CREATE_GROUP'
          },
          {
            label: 'labels.menus.Centers',
            icon: 'users-round',
            size: 'small',
            route: [
              '/centers',
              'create'
            ],
            permission: 'CREATE_CENTER'
          },
          {
            label: 'labels.menus.Journal Entry',
            icon: 'book-open',
            size: 'small',
            route: [
              '/accounting',
              'journal-entries',
              'create'
            ],
            permission: 'CREATE_JOURNALENTRY'
          },
          {
            label: 'labels.menus.Office',
            icon: 'building-2',
            size: 'small',
            route: [
              '/organization',
              'offices',
              'create'
            ],
            permission: 'CREATE_OFFICE'
          }
        ]
      },
      {
        caption: 'labels.menus.Data',
        commands: [
          {
            label: 'labels.menus.Import',
            icon: 'upload',
            size: 'big',
            route: [
              '/organization',
              'bulk-import',
              'Clients'
            ]
          },
          {
            label: 'labels.menus.Templates',
            icon: 'file-text',
            size: 'small',
            route: ['/templates']
          },
          {
            label: 'labels.menus.Print',
            icon: 'printer',
            size: 'small',
            action: 'print'
          },
          {
            label: 'labels.menus.Refresh',
            icon: 'refresh-cw',
            size: 'small',
            action: 'refresh'
          }
        ]
      },
      {
        caption: 'labels.menus.Account',
        commands: [
          {
            label: 'labels.menus.Profile',
            icon: 'user',
            size: 'big',
            route: ['/profile']
          },
          {
            label: 'labels.menus.Settings',
            icon: 'settings',
            size: 'big',
            route: ['/settings']
          },
          {
            label: 'labels.menus.Sign Out',
            icon: 'log-out',
            size: 'small',
            action: 'logout'
          }
        ]
      }
    ]
  },

  {
    id: 'home',
    label: 'labels.menus.Home',
    scope: [
      '/home',
      '/dashboard',
      '/navigation',
      '/notifications',
      '/search',
      '/collections',
      '/checker-inbox-and-tasks'
    ],
    groups: [
      {
        caption: 'labels.menus.Navigate',
        commands: [
          {
            label: 'labels.menus.Dashboard',
            icon: 'layout-dashboard',
            size: 'big',
            route: ['/dashboard']
          },
          {
            label: 'labels.menus.Navigation',
            icon: 'compass',
            size: 'big',
            route: ['/navigation']
          },
          {
            label: 'labels.menus.Search',
            icon: 'search',
            size: 'small',
            action: 'search'
          },
          {
            label: 'labels.menus.Notifications',
            icon: 'bell',
            size: 'small',
            route: ['/notifications']
          },
          {
            label: 'labels.menus.Refresh',
            icon: 'refresh-cw',
            size: 'small',
            action: 'refresh'
          }
        ]
      },
      {
        caption: 'labels.menus.Institution',
        commands: [
          {
            label: 'labels.menus.Clients',
            icon: 'users',
            size: 'big',
            route: ['/clients'],
            permission: 'READ_CLIENT'
          },
          {
            label: 'labels.menus.Groups',
            icon: 'users-round',
            size: 'big',
            route: ['/groups'],
            permission: 'READ_GROUP'
          },
          {
            label: 'labels.menus.Centers',
            icon: 'network',
            size: 'small',
            route: ['/centers'],
            permission: 'READ_CENTER'
          },
          {
            label: 'labels.menus.Collection Sheet',
            icon: 'clipboard-list',
            size: 'small',
            route: [
              '/collections',
              'collection-sheet'
            ]
          },
          {
            label: 'labels.menus.Individual Collection Sheet',
            icon: 'list-checks',
            size: 'small',
            route: [
              '/collections',
              'individual-collection-sheet'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Work',
        commands: [
          {
            label: 'labels.menus.Checker Inbox',
            icon: 'check-check',
            size: 'big',
            route: [
              '/checker-inbox-and-tasks',
              'checker-inbox'
            ]
          },
          {
            label: 'labels.menus.Client Approval',
            icon: 'square-check-big',
            size: 'small',
            route: [
              '/checker-inbox-and-tasks',
              'client-approval'
            ]
          },
          {
            label: 'labels.menus.Loan Approval',
            icon: 'scale',
            size: 'small',
            route: [
              '/checker-inbox-and-tasks',
              'loan-approval'
            ]
          },
          {
            label: 'labels.menus.Loan Disbursal',
            icon: 'hand-coins',
            size: 'small',
            route: [
              '/checker-inbox-and-tasks',
              'loan-disbursal'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Analyse',
        commands: [
          {
            label: 'labels.menus.Reports',
            icon: 'chart-column',
            size: 'big',
            route: ['/reports'],
            permission: 'READ_REPORTS'
          }
        ]
      }
    ]
  },

  {
    id: 'clients',
    label: 'labels.menus.Clients',
    scope: [
      '/clients',
      '/groups',
      '/centers'
    ],
    groups: [
      {
        caption: 'labels.menus.Client',
        commands: [
          {
            label: 'labels.menus.New Client',
            icon: 'user-plus',
            size: 'big',
            route: [
              '/clients',
              'create'
            ],
            permission: 'CREATE_CLIENT'
          },
          {
            label: 'labels.menus.Open',
            icon: 'folder-open',
            size: 'big',
            route: ['/clients'],
            permission: 'READ_CLIENT'
          },
          {
            label: 'labels.menus.Import',
            icon: 'upload',
            size: 'small',
            route: [
              '/organization',
              'bulk-import',
              'Clients'
            ]
          },
          {
            label: 'labels.menus.Edit',
            icon: 'file-text',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'edit'
            ]
          },
          {
            label: 'labels.menus.Documents',
            icon: 'copy',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'documents'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Accounts',
        commands: [
          {
            label: 'labels.menus.Loan Accounts',
            icon: 'landmark',
            size: 'big',
            route: [
              '/clients',
              ':clientId',
              'loans-accounts'
            ]
          },
          {
            label: 'labels.menus.Savings Accounts',
            icon: 'piggy-bank',
            size: 'big',
            route: [
              '/clients',
              ':clientId',
              'savings-accounts'
            ]
          },
          {
            label: 'labels.menus.Charges',
            icon: 'receipt',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'charges',
              'overview'
            ]
          },
          {
            label: 'labels.menus.Collateral',
            icon: 'shield',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'client-collateral'
            ]
          },
          {
            label: 'labels.menus.Standing Instructions',
            icon: 'git-branch',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'standing-instructions'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Actions',
        commands: [
          {
            label: 'labels.menus.Assign Staff',
            icon: 'user-check',
            size: 'big',
            route: [
              '/clients',
              ':clientId',
              'actions',
              'Assign Staff'
            ]
          },
          {
            label: 'labels.menus.Transfer',
            icon: 'arrow-right-left',
            size: 'big',
            route: [
              '/clients',
              ':clientId',
              'actions',
              'Transfer Client'
            ]
          },
          {
            label: 'labels.menus.Activate',
            icon: 'circle-check',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'actions',
              'Activate'
            ]
          },
          {
            label: 'labels.menus.Close',
            icon: 'circle-x',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'actions',
              'Close'
            ]
          },
          {
            label: 'labels.menus.Notes',
            icon: 'message-square',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'notes'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Data',
        commands: [
          {
            label: 'labels.menus.Refresh',
            icon: 'refresh-cw',
            size: 'big',
            action: 'refresh'
          },
          {
            label: 'labels.menus.Family Members',
            icon: 'users-round',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'family-members'
            ]
          },
          {
            label: 'labels.menus.Identities',
            icon: 'key',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'identities'
            ]
          },
          {
            label: 'labels.menus.Address',
            icon: 'briefcase',
            size: 'small',
            route: [
              '/clients',
              ':clientId',
              'address'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Analyse',
        commands: [
          {
            label: 'labels.menus.Reports',
            icon: 'chart-column',
            size: 'big',
            route: [
              '/reports',
              'Client'
            ],
            permission: 'READ_REPORTS'
          },
          {
            label: 'labels.menus.Audit Trails',
            icon: 'history',
            size: 'big',
            route: [
              '/system',
              'audit-trails'
            ],
            permission: 'READ_AUDIT'
          }
        ]
      }
    ]
  },

  {
    id: 'accounting',
    label: 'labels.menus.Accounting',
    scope: ['/accounting'],
    groups: [
      {
        caption: 'labels.menus.Journal Entries',
        commands: [
          {
            label: 'labels.menus.Create Journal Entry',
            icon: 'plus',
            size: 'big',
            route: [
              '/accounting',
              'journal-entries',
              'create'
            ],
            permission: 'CREATE_JOURNALENTRY'
          },
          {
            label: 'labels.menus.Frequent Postings',
            icon: 'refresh-cw',
            size: 'big',
            route: [
              '/accounting',
              'journal-entries',
              'frequent-postings'
            ]
          },
          {
            label: 'labels.menus.Search Journal Entries',
            icon: 'search',
            size: 'small',
            route: [
              '/accounting',
              'journal-entries'
            ]
          },
          {
            label: 'labels.menus.Migrate Opening Balances',
            icon: 'arrow-right-left',
            size: 'small',
            route: [
              '/accounting',
              'migrate-opening-balances'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Chart of Accounts',
        commands: [
          {
            label: 'labels.menus.Chart of Accounts',
            icon: 'network',
            size: 'big',
            route: [
              '/accounting',
              'chart-of-accounts'
            ],
            permission: 'READ_GLACCOUNT'
          },
          {
            label: 'labels.menus.Accounting Rules',
            icon: 'scale',
            size: 'small',
            route: [
              '/accounting',
              'accounting-rules'
            ]
          },
          {
            label: 'labels.menus.Financial Activity Mappings',
            icon: 'layers',
            size: 'small',
            route: [
              '/accounting',
              'financial-activity-mappings'
            ]
          },
          {
            label: 'labels.menus.Periodic Accrual Accounting',
            icon: 'calendar',
            size: 'small',
            route: [
              '/accounting',
              'periodic-accrual-accounting'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Analyse',
        commands: [
          {
            label: 'labels.menus.Reports',
            icon: 'chart-column',
            size: 'big',
            route: [
              '/reports',
              'Accounting'
            ],
            permission: 'READ_REPORTS'
          },
          {
            /* The accounting hub. It was only ever reachable from the left
               pane, and the pane now holds the drawer's own items rather than
               sections, so the ribbon has to carry it or nothing does. */
            label: 'labels.menus.Accounting',
            icon: 'book-open',
            size: 'small',
            route: ['/accounting']
          },
          {
            label: 'labels.menus.Refresh',
            icon: 'refresh-cw',
            size: 'small',
            action: 'refresh'
          },
          {
            label: 'labels.menus.Print',
            icon: 'printer',
            size: 'small',
            action: 'print'
          }
        ]
      }
    ]
  },

  {
    id: 'reports',
    label: 'labels.menus.Reports',
    scope: ['/reports'],
    groups: [
      {
        caption: 'labels.menus.Category',
        commands: [
          {
            label: 'labels.menus.All',
            icon: 'chart-column',
            size: 'big',
            route: ['/reports']
          },
          {
            label: 'labels.menus.Clients',
            icon: 'users',
            size: 'big',
            route: [
              '/reports',
              'Client'
            ]
          },
          {
            label: 'labels.menus.Loans',
            icon: 'landmark',
            size: 'small',
            route: [
              '/reports',
              'Loan'
            ]
          },
          {
            label: 'labels.menus.Savings',
            icon: 'piggy-bank',
            size: 'small',
            route: [
              '/reports',
              'Savings'
            ]
          },
          {
            label: 'labels.menus.Funds',
            icon: 'coins',
            size: 'small',
            route: [
              '/reports',
              'Fund'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Accounting',
        commands: [
          {
            label: 'labels.menus.Accounting',
            icon: 'book-open',
            size: 'big',
            route: [
              '/reports',
              'Accounting'
            ]
          },
          {
            label: 'labels.menus.XBRL',
            icon: 'file-text',
            size: 'small',
            route: [
              '/reports',
              'XBRL'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Data',
        commands: [
          {
            label: 'labels.menus.Refresh',
            icon: 'refresh-cw',
            size: 'big',
            action: 'refresh'
          },
          {
            label: 'labels.menus.Print',
            icon: 'printer',
            size: 'small',
            action: 'print'
          }
        ]
      }
    ]
  },

  {
    id: 'administration',
    label: 'labels.menus.Admin',
    scope: [
      '/organization',
      '/system',
      '/products',
      '/templates',
      '/appusers'
    ],
    groups: [
      {
        caption: 'labels.menus.Organization',
        commands: [
          {
            label: 'labels.menus.Organization',
            icon: 'building-2',
            size: 'big',
            route: ['/organization'],
            permission: 'READ_OFFICE'
          },
          {
            label: 'labels.menus.Users',
            icon: 'user',
            size: 'big',
            route: ['/appusers'],
            permission: 'READ_USER'
          },
          {
            label: 'labels.menus.Offices',
            icon: 'network',
            size: 'small',
            route: [
              '/organization',
              'offices'
            ]
          },
          {
            label: 'labels.menus.Employees',
            icon: 'users',
            size: 'small',
            route: [
              '/organization',
              'employees'
            ]
          },
          {
            label: 'labels.menus.Currencies',
            icon: 'banknote',
            size: 'small',
            route: [
              '/organization',
              'currencies'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Products',
        commands: [
          {
            label: 'labels.menus.Products',
            icon: 'package',
            size: 'big',
            route: ['/products']
          },
          {
            label: 'labels.menus.Loan Products',
            icon: 'landmark',
            size: 'small',
            route: [
              '/products',
              'loan-products'
            ]
          },
          {
            label: 'labels.menus.Saving Products',
            icon: 'piggy-bank',
            size: 'small',
            route: [
              '/products',
              'saving-products'
            ]
          },
          {
            label: 'labels.menus.Charges',
            icon: 'receipt',
            size: 'small',
            route: [
              '/products',
              'charges'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.System',
        commands: [
          {
            label: 'labels.menus.System',
            icon: 'wrench',
            size: 'big',
            route: ['/system']
          },
          {
            label: 'labels.menus.Templates',
            icon: 'file-text',
            size: 'big',
            route: ['/templates']
          },
          {
            label: 'labels.menus.Manage Data Tables',
            icon: 'database',
            size: 'small',
            route: [
              '/system',
              'data-tables'
            ]
          },
          {
            label: 'labels.menus.Audit Trails',
            icon: 'history',
            size: 'small',
            route: [
              '/system',
              'audit-trails'
            ]
          },
          {
            label: 'labels.menus.Configure Maker Checker Tasks',
            icon: 'check-check',
            size: 'small',
            route: [
              '/system',
              'configure-mc-tasks'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Setup',
        commands: [
          {
            label: 'labels.menus.Configuration Wizard',
            icon: 'info',
            size: 'big',
            action: 'wizard',
            permission: 'READ_CONFIG_WIZARD'
          }
        ]
      }
    ]
  },

  {
    id: 'view',
    label: 'labels.menus.View',
    groups: [
      {
        caption: 'labels.menus.Layout',
        commands: [
          {
            label: 'labels.menus.Navigation Pane',
            icon: 'columns-3',
            size: 'big',
            action: 'toggle-nav'
          },
          {
            label: 'labels.menus.Theme Picker',
            icon: 'moon',
            size: 'big',
            action: 'theme'
          }
        ]
      },
      {
        caption: 'labels.menus.Data',
        commands: [
          {
            label: 'labels.menus.Refresh',
            icon: 'refresh-cw',
            size: 'big',
            action: 'refresh'
          },
          {
            label: 'labels.menus.Print',
            icon: 'printer',
            size: 'small',
            action: 'print'
          },
          {
            label: 'labels.menus.Keyboard Shortcuts',
            icon: 'keyboard',
            size: 'small',
            action: 'shortcuts'
          }
        ]
      }
    ]
  },

  {
    id: 'help',
    label: 'labels.menus.Help',
    groups: [
      {
        caption: 'labels.menus.Help',
        commands: [
          {
            label: 'labels.menus.Documentation',
            icon: 'life-buoy',
            size: 'big',
            action: 'help'
          },
          {
            label: 'labels.menus.Keyboard Shortcuts',
            icon: 'keyboard',
            size: 'big',
            action: 'shortcuts'
          },
          {
            label: 'labels.menus.Configuration Wizard',
            icon: 'info',
            size: 'small',
            action: 'wizard',
            permission: 'READ_CONFIG_WIZARD'
          },
          {
            label: 'labels.menus.Settings',
            icon: 'settings',
            size: 'small',
            route: ['/settings']
          }
        ]
      }
    ]
  }
];
