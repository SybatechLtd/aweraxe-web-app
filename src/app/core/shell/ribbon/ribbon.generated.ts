/**
 * GENERATED FILE -- DO NOT EDIT.
 *
 * Produced by tools/ribbon/generate.js from the app's own navigation:
 *   tabs and groups   <- tools/ribbon/top-menu.json (the Mifos X top menu)
 *   group commands    <- the landing-page tiles those menu items point at
 *   RESOURCE_ACTIONS  <- each page's own Create/Import buttons
 *
 * Re-run `npm run ribbon:generate` after changing a menu, a landing page or a
 * page's action buttons. Editing this file by hand puts the ribbon back out of
 * step with the pages it is supposed to mirror, which is the whole thing it
 * exists to avoid.
 */
import { RibbonTab, ResourceActions } from './ribbon.model';

/** One tab per top menu item, one group per child of that item. */
export const RIBBON_TABS: RibbonTab[] = [
  {
    id: 'file',
    label: 'labels.menus.File',
    backstage: true,
    scope: [
      '/profile',
      '/settings'
    ],
    groups: [
      {
        caption: 'labels.menus.File',
        commands: [
          {
            label: 'labels.menus.Configuration Wizard',
            icon: 'info',
            size: 'small',
            action: 'wizard',
            permission: 'READ_CONFIG_WIZARD'
          },
          {
            label: 'labels.menus.Profile',
            icon: 'user',
            size: 'small',
            route: [
              'profile'
            ]
          },
          {
            label: 'labels.menus.Settings',
            icon: 'settings',
            size: 'small',
            route: [
              'settings'
            ]
          },
          {
            label: 'labels.menus.Help',
            icon: 'circle-question-mark',
            size: 'small',
            action: 'help'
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
    id: 'institution',
    label: 'labels.menus.Institution',
    permission: 'READ_INSTITUTION',
    scope: [
      '/clients',
      '/groups',
      '/centers'
    ],
    groups: [
      {
        caption: 'labels.menus.Clients',
        commands: [
          {
            label: 'labels.menus.Clients',
            icon: 'user',
            size: 'small',
            route: [
              'clients'
            ]
          },
          {
            label: 'labels.buttons.Import Client',
            icon: 'download',
            size: 'small',
            route: [
              'organization',
              'bulk-import',
              'Clients'
            ],
            permission: 'CREATE_CLIENT'
          },
          {
            label: 'labels.buttons.Create Client',
            icon: 'plus',
            size: 'small',
            route: [
              'clients',
              'create'
            ],
            permission: 'CREATE_CLIENT'
          }
        ]
      },
      {
        caption: 'labels.menus.Groups',
        commands: [
          {
            label: 'labels.menus.Groups',
            icon: 'users',
            size: 'small',
            route: [
              'groups'
            ]
          },
          {
            label: 'labels.buttons.Import Group',
            icon: 'download',
            size: 'small',
            route: [
              'organization',
              'bulk-import',
              'Groups'
            ]
          },
          {
            label: 'labels.buttons.Create Group',
            icon: 'plus',
            size: 'small',
            route: [
              'groups',
              'create'
            ],
            permission: 'CREATE_GROUP'
          }
        ]
      },
      {
        caption: 'labels.menus.Centers',
        commands: [
          {
            label: 'labels.menus.Centers',
            icon: 'building-2',
            size: 'small',
            route: [
              'centers'
            ]
          },
          {
            label: 'labels.buttons.Import Center',
            icon: 'download',
            size: 'small',
            route: [
              'organization',
              'bulk-import',
              'Centers'
            ],
            permission: 'CREATE_CENTER'
          },
          {
            label: 'labels.buttons.Create Center',
            icon: 'plus',
            size: 'small',
            route: [
              'centers',
              'create'
            ],
            permission: 'CREATE_CENTER'
          }
        ]
      }
    ]
  },
  {
    id: 'accounting',
    label: 'labels.menus.Accounting',
    permission: 'READ_ACCOUNTING',
    scope: [
      '/accounting'
    ],
    groups: [
      {
        caption: 'labels.menus.Accounting',
        commands: [
          {
            label: 'labels.heading.Frequent Postings',
            icon: 'refresh-cw',
            size: 'small',
            route: [
              'accounting',
              'journal-entries',
              'frequent-postings'
            ],
            permission: 'CREATE_JOURNALENTRY'
          },
          {
            label: 'labels.heading.Create Journal Entries',
            icon: 'plus',
            size: 'small',
            route: [
              'accounting',
              'journal-entries',
              'create'
            ],
            permission: 'CREATE_JOURNALENTRY'
          },
          {
            label: 'labels.heading.Search Journal Entries',
            icon: 'search',
            size: 'small',
            route: [
              'accounting',
              'journal-entries'
            ],
            permission: 'READ_JOURNALENTRY'
          },
          {
            label: 'labels.heading.Accounts Linked to Financial Activities',
            icon: 'link',
            size: 'small',
            route: [
              'accounting',
              'financial-activity-mappings'
            ],
            permission: 'READ_FINANCIALACTIVITYACCOUNT'
          },
          {
            label: 'labels.heading.Migrate Opening Balances (Office-wise)',
            icon: 'hand-coins',
            size: 'small',
            route: [
              'accounting',
              'migrate-opening-balances'
            ],
            permission: 'READ_JOURNALENTRY'
          },
          {
            label: 'labels.heading.Chart of Accounts',
            icon: 'network',
            size: 'small',
            route: [
              'accounting',
              'chart-of-accounts'
            ],
            permission: 'READ_GLACCOUNT'
          },
          {
            label: 'labels.heading.Closing Entries',
            icon: 'archive',
            size: 'small',
            route: [
              'accounting',
              'closing-entries'
            ],
            permission: 'READ_GLCLOSURE'
          },
          {
            label: 'labels.heading.Accounting Rules',
            icon: 'list',
            size: 'small',
            route: [
              'accounting',
              'accounting-rules'
            ],
            permission: 'READ_ACCOUNTINGRULE'
          },
          {
            label: 'labels.heading.Accruals',
            icon: 'calendar',
            size: 'small',
            route: [
              'accounting',
              'periodic-accruals'
            ],
            permission: 'EXECUTE_PERIODICACCRUALACCOUNTING'
          },
          {
            label: 'labels.heading.Provisioning Entries',
            icon: 'settings',
            size: 'small',
            route: [
              'accounting',
              'provisioning-entries'
            ],
            permission: 'VIEW_PROVISIONING_ENTRIES'
          }
        ]
      }
    ]
  },
  {
    id: 'reports',
    label: 'labels.menus.Reports',
    permission: 'READ_REPORTS',
    scope: [
      '/reports',
      '/reports/Client',
      '/reports/Loan',
      '/reports/Savings',
      '/reports/Fund',
      '/reports/Accounting'
    ],
    groups: [
      {
        caption: 'labels.menus.Reports',
        commands: [
          {
            label: 'labels.menus.All',
            icon: 'chart-column',
            size: 'small',
            route: [
              'reports'
            ]
          },
          {
            label: 'labels.menus.Clients',
            icon: 'user',
            size: 'small',
            route: [
              'reports',
              'Client'
            ]
          },
          {
            label: 'labels.menus.Loans',
            icon: 'hand-coins',
            size: 'small',
            route: [
              'reports',
              'Loan'
            ]
          },
          {
            label: 'labels.menus.Savings',
            icon: 'banknote',
            size: 'small',
            route: [
              'reports',
              'Savings'
            ]
          },
          {
            label: 'labels.menus.Funds',
            icon: 'wallet',
            size: 'small',
            route: [
              'reports',
              'Fund'
            ]
          },
          {
            label: 'labels.menus.Accounting',
            icon: 'book-open',
            size: 'small',
            route: [
              'reports',
              'Accounting'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'admin',
    label: 'labels.menus.Admin',
    permission: 'READ_ADMIN',
    scope: [
      '/appusers',
      '/organization',
      '/system',
      '/products',
      '/templates'
    ],
    groups: [
      {
        caption: 'labels.menus.Users',
        commands: [
          {
            label: 'labels.menus.Users',
            icon: 'user-round',
            size: 'small',
            route: [
              'appusers'
            ]
          },
          {
            label: 'labels.buttons.Create User',
            icon: 'plus',
            size: 'small',
            route: [
              'appusers',
              'create'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Organization',
        commands: [
          {
            label: 'labels.heading.Manage Offices',
            icon: 'building-2',
            size: 'small',
            route: [
              'organization',
              'offices'
            ],
            permission: 'READ_OFFICE'
          },
          {
            label: 'labels.heading.Manage Holidays',
            icon: 'calendar',
            size: 'small',
            route: [
              'organization',
              'holidays'
            ],
            permission: 'READ_HOLIDAY'
          },
          {
            label: 'labels.heading.Manage Employees',
            icon: 'user',
            size: 'small',
            route: [
              'organization',
              'employees'
            ],
            permission: 'READ_STAFF'
          },
          {
            label: 'labels.heading.Standing Instructions History',
            icon: 'book-open',
            size: 'small',
            route: [
              'organization',
              'standing-instructions-history'
            ],
            permission: 'READ_STANDINGINSTRUCTION'
          },
          {
            label: 'labels.text.Investors',
            icon: 'user-round',
            size: 'small',
            route: [
              'organization',
              'investors'
            ],
            permission: 'READ_OFFICE'
          },
          {
            label: 'labels.heading.Fund Mapping',
            icon: 'banknote',
            size: 'small',
            route: [
              'organization',
              'fund-mapping'
            ],
            permission: 'READ_OFFICE'
          },
          {
            label: 'labels.heading.Password Preferences',
            icon: 'lock',
            size: 'small',
            route: [
              'organization',
              'password-preferences'
            ],
            permission: 'READ_PASSWORD_VALIDATION_POLICY'
          },
          {
            label: 'labels.heading.Loan Provisioning Criteria',
            icon: 'pencil',
            size: 'small',
            route: [
              'organization',
              'provisioning-criteria'
            ],
            permission: 'VIEW_PROVISIONS'
          },
          {
            label: 'labels.heading.Entity Data Table Checks',
            icon: 'check',
            size: 'small',
            route: [
              'organization',
              'entity-data-table-checks'
            ],
            permission: 'READ_ENTITY_DATATABLE_CHECK'
          },
          {
            label: 'labels.heading.Currency Configuration',
            icon: 'settings',
            size: 'small',
            route: [
              'organization',
              'currencies'
            ],
            permission: 'READ_CURRENCY'
          },
          {
            label: 'labels.heading.Manage Funds',
            icon: 'banknote',
            size: 'small',
            route: [
              'organization',
              'manage-funds'
            ],
            permission: 'READ_FUND'
          },
          {
            label: 'labels.heading.Bulk Loan Reassignment',
            icon: 'banknote',
            size: 'small',
            route: [
              'organization',
              'bulkloan'
            ],
            permission: 'BULKREASSIGN_LOAN'
          },
          {
            label: 'labels.heading.Teller / Cashier Management',
            icon: 'banknote',
            size: 'small',
            route: [
              'organization',
              'tellers'
            ],
            permission: 'READ_TELLER'
          },
          {
            label: 'labels.heading.Working Days',
            icon: 'calendar',
            size: 'small',
            route: [
              'organization',
              'working-days'
            ],
            permission: 'READ_WORKINGDAYS'
          },
          {
            label: 'labels.heading.Payment Type',
            icon: 'circle-dollar-sign',
            size: 'small',
            route: [
              'organization',
              'payment-types'
            ],
            permission: 'READ_PAYMENTTYPE'
          },
          {
            label: 'labels.heading.SMS Campaigns',
            icon: 'mail',
            size: 'small',
            route: [
              'organization',
              'sms-campaigns'
            ],
            permission: 'VIEW_SMSCAMPAIGNS'
          },
          {
            label: 'labels.heading.AdHocQuery',
            icon: 'chevron-right',
            size: 'small',
            route: [
              'organization',
              'adhoc-query'
            ],
            permission: 'VIEW_ADHOC'
          },
          {
            label: 'labels.heading.Bulk Import',
            icon: 'upload',
            size: 'small',
            route: [
              'organization',
              'bulk-import'
            ],
            permission: 'VIEW_BULKIMPORT'
          }
        ]
      },
      {
        caption: 'labels.menus.System',
        commands: [
          {
            label: 'labels.heading.Manage Data tables',
            icon: 'table',
            size: 'small',
            route: [
              'system',
              'data-tables'
            ]
          },
          {
            label: 'labels.heading.Manage Codes',
            icon: 'list',
            size: 'small',
            route: [
              'system',
              'codes'
            ]
          },
          {
            label: 'labels.heading.Manage Roles and Permissions',
            icon: 'key',
            size: 'small',
            route: [
              'system',
              'roles-and-permissions'
            ]
          },
          {
            label: 'labels.heading.Configure Maker Checker Tasks',
            icon: 'network',
            size: 'small',
            route: [
              'system',
              'configure-mc-tasks'
            ]
          },
          {
            label: 'labels.heading.Manage Hooks',
            icon: 'anchor',
            size: 'small',
            route: [
              'system',
              'hooks'
            ]
          },
          {
            label: 'labels.heading.Entity to Entity Mapping',
            icon: 'route',
            size: 'small',
            route: [
              'system',
              'entity-to-entity-mapping'
            ]
          },
          {
            label: 'labels.heading.Manage External Events',
            icon: 'anchor',
            size: 'small',
            route: [
              'system',
              'external-events'
            ],
            permission: 'READ_EXTERNAL_EVENT_CONFIGURATION'
          },
          {
            label: 'labels.heading.Audit Trails',
            icon: 'wallet',
            size: 'small',
            route: [
              'system',
              'audit-trails'
            ]
          },
          {
            label: 'labels.heading.Manage Reports',
            icon: 'file-text',
            size: 'small',
            route: [
              'system',
              'reports'
            ]
          },
          {
            label: 'labels.heading.Manage Jobs',
            icon: 'clock',
            size: 'small',
            route: [
              'system',
              'manage-jobs'
            ]
          },
          {
            label: 'labels.heading.Configurations',
            icon: 'settings',
            size: 'small',
            route: [
              'system',
              'configurations'
            ]
          },
          {
            label: 'labels.heading.Account Number Preferences',
            icon: 'key',
            size: 'small',
            route: [
              'system',
              'account-number-preferences'
            ]
          },
          {
            label: 'labels.heading.External Services',
            icon: 'settings',
            size: 'small',
            route: [
              'system',
              'external-services'
            ]
          }
        ]
      },
      {
        caption: 'labels.menus.Products',
        commands: [
          {
            label: 'labels.heading.Loan Products',
            icon: 'briefcase',
            size: 'small',
            route: [
              'products',
              'loan-products'
            ],
            permission: 'READ_LOANPRODUCT'
          },
          {
            label: 'labels.heading.Savings Products',
            icon: 'briefcase',
            size: 'small',
            route: [
              'products',
              'saving-products'
            ],
            permission: 'READ_SAVINGSPRODUCT'
          },
          {
            label: 'labels.heading.Share Products',
            icon: 'briefcase',
            size: 'small',
            route: [
              'products',
              'share-products'
            ],
            permission: 'READ_SHAREPRODUCT'
          },
          {
            label: 'labels.heading.Charges',
            icon: 'banknote',
            size: 'small',
            route: [
              'products',
              'charges'
            ],
            permission: 'READ_CHARGE'
          },
          {
            label: 'labels.heading.Collateral Management',
            icon: 'banknote',
            size: 'small',
            route: [
              'products',
              'collaterals'
            ]
          },
          {
            label: 'labels.heading.Delinquency Buckets',
            icon: 'briefcase',
            size: 'small',
            route: [
              'products',
              'delinquency-bucket-configurations'
            ],
            permission: 'READ_DELINQUENCY_BUCKET'
          },
          {
            label: 'labels.heading.Products Mix',
            icon: 'shuffle',
            size: 'small',
            route: [
              'products',
              'products-mix'
            ],
            permission: 'READ_PRODUCTMIX'
          },
          {
            label: 'labels.heading.Fixed Deposit Products',
            icon: 'briefcase',
            size: 'small',
            route: [
              'products',
              'fixed-deposit-products'
            ],
            permission: 'READ_FIXEDDEPOSITPRODUCT'
          },
          {
            label: 'labels.heading.Recurring Deposit Products',
            icon: 'briefcase',
            size: 'small',
            route: [
              'products',
              'recurring-deposit-products'
            ],
            permission: 'READ_RECURRINGDEPOSITPRODUCT'
          },
          {
            label: 'labels.heading.Manage Tax Configurations',
            icon: 'settings',
            size: 'small',
            route: [
              'products',
              'tax-configurations'
            ],
            permission: 'READ_TAXGROUP'
          },
          {
            label: 'labels.heading.Floating Rates',
            icon: 'banknote',
            size: 'small',
            route: [
              'products',
              'floating-rates'
            ],
            permission: 'READ_FLOATINGRATE'
          }
        ]
      },
      {
        caption: 'labels.menus.Templates',
        commands: [
          {
            label: 'labels.menus.Templates',
            icon: 'file-text',
            size: 'small',
            route: [
              'templates'
            ]
          },
          {
            label: 'labels.buttons.Create Template',
            icon: 'plus',
            size: 'small',
            route: [
              'templates',
              'create'
            ],
            permission: 'CREATE_TEMPLATE'
          }
        ]
      }
    ]
  }
];

/**
 * The Create / Import buttons each page carries, keyed by that page's route.
 * The ribbon matches the open URL against these longest-first and leads with
 * the winner, so the commands on the bar are the ones the screen already has.
 */
export const RESOURCE_ACTIONS: ResourceActions[] = [
  {
    route: [
      'clients',
      ':clientId',
      'loans-accounts',
      ':loanId',
      'loan-collateral'
    ],
    commands: [
      {
        label: 'labels.buttons.Add Collateral',
        icon: 'circle-dot',
        size: 'big',
        route: [
          'clients',
          ':clientId',
          'loans-accounts',
          ':loanId',
          'actions',
          'Add Collateral'
        ]
      }
    ]
  },
  {
    route: [
      'organization',
      'tellers',
      ':id',
      'cashiers'
    ],
    commands: [
      {
        label: 'labels.buttons.New Cashier',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'tellers',
          ':id',
          'cashiers',
          'create'
        ],
        permission: 'CREATE_CASHIERS_FOR_TELLER'
      }
    ]
  },
  {
    route: [
      'clients',
      ':clientId',
      'family-members'
    ],
    commands: [
      {
        label: 'labels.buttons.Add',
        icon: 'plus',
        size: 'big',
        route: [
          'clients',
          ':clientId',
          'family-members',
          'add'
        ]
      }
    ]
  },
  {
    route: [
      'groups',
      ':groupId',
      'committee'
    ],
    commands: [
      {
        label: 'labels.buttons.Add',
        icon: 'circle-dot',
        size: 'big',
        route: [
          'groups',
          ':groupId',
          'committee',
          'add-role'
        ],
        permission: 'ASSIGNROLE_GROUP'
      }
    ]
  },
  {
    route: [
      'products',
      'delinquency-bucket-configurations',
      'buckets'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Delinquency Bucket',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'delinquency-bucket-configurations',
          'buckets',
          'create'
        ],
        permission: 'CREATE_DELINQUENCY_BUCKET'
      }
    ]
  },
  {
    route: [
      'products',
      'delinquency-bucket-configurations',
      'ranges'
    ],
    commands: [
      {
        label: 'labels.text.Create Delinquency Range',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'delinquency-bucket-configurations',
          'ranges',
          'create'
        ],
        permission: 'CREATE_DELINQUENCY_RANGE'
      }
    ]
  },
  {
    route: [
      'products',
      'tax-configurations',
      'tax-components'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Tax Component',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'tax-configurations',
          'tax-components',
          'create'
        ],
        permission: 'CREATE_TAXCOMPONENT'
      }
    ]
  },
  {
    route: [
      'products',
      'tax-configurations',
      'tax-groups'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Tax Groups',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'tax-configurations',
          'tax-groups',
          'create'
        ],
        permission: 'CREATE_TAXGROUP'
      }
    ]
  },
  {
    route: [
      'accounting',
      'accounting-rules'
    ],
    commands: [
      {
        label: 'labels.buttons.Add Rule',
        icon: 'plus',
        size: 'big',
        route: [
          'accounting',
          'accounting-rules',
          'create'
        ],
        permission: 'CREATE_ACCOUNTINGRULE'
      }
    ]
  },
  {
    route: [
      'accounting',
      'chart-of-accounts'
    ],
    commands: [
      {
        label: 'labels.buttons.Add Account',
        icon: 'plus',
        size: 'big',
        route: [
          'accounting',
          'chart-of-accounts',
          'gl-accounts',
          'create'
        ],
        permission: 'CREATE_GLACCOUNT'
      }
    ]
  },
  {
    route: [
      'accounting',
      'closing-entries'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Closure',
        icon: 'plus',
        size: 'big',
        route: [
          'accounting',
          'closing-entries',
          'create'
        ],
        permission: 'CREATE_GLCLOSURE'
      }
    ]
  },
  {
    route: [
      'accounting',
      'financial-activity-mappings'
    ],
    commands: [
      {
        label: 'labels.buttons.Define New Mapping',
        icon: 'plus',
        size: 'big',
        route: [
          'accounting',
          'financial-activity-mappings',
          'create'
        ],
        permission: 'CREATE_FINANCIALACTIVITYACCOUNT'
      }
    ]
  },
  {
    route: [
      'accounting',
      'provisioning-entries'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Provisioning Entry',
        icon: 'plus',
        size: 'big',
        route: [
          'accounting',
          'provisioning-entries',
          'create'
        ],
        permission: 'VIEW_ALL_PROVISIONING_ENTRIES'
      }
    ]
  },
  {
    route: [
      'clients',
      ':clientId'
    ],
    commands: [
      {
        label: 'labels.buttons.New Loan Account',
        icon: 'circle-dot',
        size: 'big',
        route: [
          'clients',
          ':clientId',
          'loans-accounts',
          'create'
        ],
        permission: 'CREATE_LOAN'
      },
      {
        label: 'labels.buttons.New Savings Account',
        icon: 'circle-dot',
        size: 'big',
        route: [
          'clients',
          ':clientId',
          'savings-accounts',
          'create'
        ],
        permission: 'CREATE_SAVINGSACCOUNT'
      },
      {
        label: 'labels.buttons.New Share Account',
        icon: 'circle-dot',
        size: 'big',
        route: [
          'clients',
          ':clientId',
          'shares-accounts',
          'create'
        ],
        permission: 'CREATE_SHAREACCOUNT'
      },
      {
        label: 'labels.buttons.New Recurring Deposit Account',
        icon: 'circle-dot',
        size: 'big',
        route: [
          'clients',
          ':clientId',
          'recurring-deposits-accounts',
          'create-recurring-deposits-account'
        ],
        permission: 'CREATE_RECURRINGDEPOSITACCOUNT'
      },
      {
        label: 'labels.buttons.New Fixed Deposits Account',
        icon: 'circle-dot',
        size: 'big',
        route: [
          'clients',
          ':clientId',
          'fixed-deposits-accounts',
          'create'
        ],
        permission: 'CREATE_FIXEDDEPOSITACCOUNT'
      }
    ]
  },
  {
    route: [
      'organization',
      'adhoc-query'
    ],
    commands: [
      {
        label: 'labels.buttons.Create AdHoc Query',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'adhoc-query',
          'create'
        ],
        permission: 'CREATE_ADHOC'
      }
    ]
  },
  {
    route: [
      'organization',
      'employees'
    ],
    commands: [
      {
        label: 'labels.buttons.Import Employees',
        icon: 'upload',
        size: 'big',
        route: [
          'organization',
          'bulk-import',
          'Employees'
        ],
        permission: 'CREATE_STAFF'
      },
      {
        label: 'labels.buttons.Create Employee',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'employees',
          'create'
        ],
        permission: 'CREATE_STAFF'
      }
    ]
  },
  {
    route: [
      'organization',
      'entity-data-table-checks'
    ],
    commands: [
      {
        label: 'labels.buttons.Create',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'entity-data-table-checks',
          'create'
        ],
        permission: 'CREATE_ENTITY_DATATABLE_CHECK'
      }
    ]
  },
  {
    route: [
      'organization',
      'holidays'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Holiday',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'holidays',
          'create'
        ],
        permission: 'CREATE_HOLIDAY'
      }
    ]
  },
  {
    route: [
      'organization',
      'provisioning-criteria'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Provisioning Criteria',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'provisioning-criteria',
          'create'
        ],
        permission: 'CREATE_PROVISIONING_CRITERIA'
      }
    ]
  },
  {
    route: [
      'organization',
      'manage-funds'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Fund',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'manage-funds',
          'create'
        ],
        permission: 'CREATE_FUND'
      }
    ]
  },
  {
    route: [
      'organization',
      'offices'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Office',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'offices',
          'create'
        ],
        permission: 'CREATE_OFFICE'
      },
      {
        label: 'labels.buttons.Import Offices',
        icon: 'upload',
        size: 'big',
        route: [
          'organization',
          'bulk-import',
          'Offices'
        ],
        permission: 'CREATE_OFFICE'
      }
    ]
  },
  {
    route: [
      'organization',
      'payment-types'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Payment Type',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'payment-types',
          'create'
        ],
        permission: 'CREATE_PAYMENTTYPE'
      }
    ]
  },
  {
    route: [
      'organization',
      'sms-campaigns'
    ],
    commands: [
      {
        label: 'labels.buttons.Create SMS Campaign',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'sms-campaigns',
          'create'
        ],
        permission: 'CREATE_SMSCAMPAIGN'
      }
    ]
  },
  {
    route: [
      'organization',
      'tellers'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Teller',
        icon: 'plus',
        size: 'big',
        route: [
          'organization',
          'tellers',
          'create'
        ],
        permission: 'CREATE_TELLER'
      }
    ]
  },
  {
    route: [
      'products',
      'charges'
    ],
    commands: [
      {
        label: 'labels.text.Create Charge',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'charges',
          'create'
        ],
        permission: 'CREATE_CHARGE'
      }
    ]
  },
  {
    route: [
      'products',
      'collaterals'
    ],
    commands: [
      {
        label: 'labels.text.Create Collateral',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'collaterals',
          'create'
        ],
        permission: 'CREATE_CHARGE'
      }
    ]
  },
  {
    route: [
      'products',
      'fixed-deposit-products'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Fixed Deposit Product',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'fixed-deposit-products',
          'create'
        ],
        permission: 'CREATE_FIXEDDEPOSITPRODUCT'
      }
    ]
  },
  {
    route: [
      'products',
      'floating-rates'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Floating Rate',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'floating-rates',
          'create'
        ],
        permission: 'CREATE_FLOATINGRATE'
      }
    ]
  },
  {
    route: [
      'products',
      'loan-products'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Loan Product',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'loan-products',
          'create'
        ],
        permission: 'CREATE_LOANPRODUCT'
      }
    ]
  },
  {
    route: [
      'products',
      'products-mix'
    ],
    commands: [
      {
        label: 'labels.buttons.Add',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'products-mix',
          'create'
        ],
        permission: 'CREATE_PRODUCTMIX'
      }
    ]
  },
  {
    route: [
      'products',
      'saving-products'
    ],
    commands: [
      {
        label: 'labels.text.Create Savings Product',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'saving-products',
          'create'
        ],
        permission: 'CREATE_SAVINGSPRODUCT'
      }
    ]
  },
  {
    route: [
      'products',
      'share-products'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Share Product',
        icon: 'plus',
        size: 'big',
        route: [
          'products',
          'share-products',
          'create'
        ],
        permission: 'CREATE_SHAREPRODUCT'
      }
    ]
  },
  {
    route: [
      'system',
      'account-number-preferences'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Preference',
        icon: 'plus',
        size: 'big',
        route: [
          'system',
          'account-number-preferences',
          'create'
        ],
        permission: 'ADD_PREFERENCES'
      }
    ]
  },
  {
    route: [
      'system',
      'codes'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Code',
        icon: 'plus',
        size: 'big',
        route: [
          'system',
          'codes',
          'create'
        ],
        permission: 'CREATE_CODE'
      }
    ]
  },
  {
    route: [
      'system',
      'data-tables'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Data Table',
        icon: 'plus',
        size: 'big',
        route: [
          'system',
          'data-tables',
          'create'
        ],
        permission: 'CREATE_DATATABLE'
      }
    ]
  },
  {
    route: [
      'system',
      'hooks'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Hook',
        icon: 'plus',
        size: 'big',
        route: [
          'system',
          'hooks',
          'create'
        ],
        permission: 'CREATE_HOOK'
      }
    ]
  },
  {
    route: [
      'system',
      'reports'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Report',
        icon: 'plus',
        size: 'big',
        route: [
          'system',
          'reports',
          'create'
        ],
        permission: 'CREATE_REPORT'
      }
    ]
  },
  {
    route: [
      'system',
      'surveys'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Surveys',
        icon: 'plus',
        size: 'big',
        route: [
          'system',
          'surveys',
          'create'
        ]
      }
    ]
  },
  {
    route: [
      'centers'
    ],
    commands: [
      {
        label: 'labels.buttons.Import Center',
        icon: 'download',
        size: 'big',
        route: [
          'organization',
          'bulk-import',
          'Centers'
        ],
        permission: 'CREATE_CENTER'
      },
      {
        label: 'labels.buttons.Create Center',
        icon: 'plus',
        size: 'big',
        route: [
          'centers',
          'create'
        ],
        permission: 'CREATE_CENTER'
      }
    ]
  },
  {
    route: [
      'clients'
    ],
    commands: [
      {
        label: 'labels.buttons.Import Client',
        icon: 'download',
        size: 'big',
        route: [
          'organization',
          'bulk-import',
          'Clients'
        ],
        permission: 'CREATE_CLIENT'
      },
      {
        label: 'labels.buttons.Create Client',
        icon: 'plus',
        size: 'big',
        route: [
          'clients',
          'create'
        ],
        permission: 'CREATE_CLIENT'
      }
    ]
  },
  {
    route: [
      'groups'
    ],
    commands: [
      {
        label: 'labels.buttons.Import Group',
        icon: 'download',
        size: 'big',
        route: [
          'organization',
          'bulk-import',
          'Groups'
        ]
      },
      {
        label: 'labels.buttons.Create Group',
        icon: 'plus',
        size: 'big',
        route: [
          'groups',
          'create'
        ],
        permission: 'CREATE_GROUP'
      }
    ]
  },
  {
    route: [
      'templates'
    ],
    commands: [
      {
        label: 'labels.buttons.Create Template',
        icon: 'plus',
        size: 'big',
        route: [
          'templates',
          'create'
        ],
        permission: 'CREATE_TEMPLATE'
      }
    ]
  },
  {
    route: [
      'appusers'
    ],
    commands: [
      {
        label: 'labels.buttons.Create User',
        icon: 'plus',
        size: 'big',
        route: [
          'appusers',
          'create'
        ]
      }
    ]
  },
  {
    route: [
      'appusers'
    ],
    commands: [
      {
        label: 'labels.buttons.Create User',
        icon: 'plus',
        size: 'big',
        route: [
          'appusers',
          'create'
        ]
      }
    ]
  }
];
