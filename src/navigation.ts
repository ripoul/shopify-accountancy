import type { SectionKey } from './theme'

export interface NavItem {
  labelKey: string
  /** Path under /store/:id */
  to: string
}

export interface NavSection {
  key: Exclude<SectionKey, 'account'>
  labelKey: string
  items: NavItem[]
}

export const NAV_SECTIONS: NavSection[] = [
  {
    key: 'stats',
    labelKey: 'nav.statsSection',
    items: [
      { labelKey: 'nav.statsCurrentQuarter', to: 'stats/current-quarter' },
      { labelKey: 'nav.statsAllTime', to: 'stats/all-time' },
      { labelKey: 'nav.statsProducts', to: 'stats/products' },
    ],
  },
  {
    key: 'data',
    labelKey: 'nav.configSection',
    items: [
      { labelKey: 'nav.configOrders', to: 'config/orders' },
      { labelKey: 'nav.configProducts', to: 'config/products' },
      { labelKey: 'nav.configPurchases', to: 'config/purchases' },
      {
        labelKey: 'nav.configBankTransactions',
        to: 'config/bank-transactions',
      },
      { labelKey: 'nav.configCash', to: 'config/cash' },
    ],
  },
  {
    key: 'fiscal',
    labelKey: 'nav.fiscalSection',
    items: [
      { labelKey: 'nav.configRoyalties', to: 'config/royalties' },
      { labelKey: 'nav.configTaxes', to: 'config/taxes' },
    ],
  },
]

export const sectionFromPath = (pathname: string): NavSection['key'] => {
  const match = NAV_SECTIONS.find((s) =>
    s.items.some((i) => pathname.includes(`/${i.to}`)),
  )
  return match?.key ?? 'stats'
}
