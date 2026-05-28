// Mock data for CortexAI landing page filters
window.CORTEX_DATA = {
  domains: [
    {
      id: "fc",
      name: "Focus Categories",
      tagline: "Vertical-specific category insights",
      filters: ["region", "category", "timeframeType", "timeframeDetail"]
    },
    {
      id: "ga",
      name: "Global Analytics",
      tagline: "Cross-cutting marketplace KPIs",
      filters: ["region", "timeframeType", "timeframeDetail"]
    }
  ],

  regions: [
    { id: "US",     name: "United States",      tag: "Single market" },
    { id: "UK",     name: "United Kingdom",     tag: "Single market" },
    { id: "DE",     name: "Germany",            tag: "Single market" },
    { id: "AU",     name: "Australia",          tag: "Single market" },
    { id: "JP",     name: "Japan",              tag: "Single market" },
    { id: "BIG3",   name: "Big 3",              tag: "US · UK · DE" },
    { id: "FRITCA", name: "FRITCA",             tag: "FR · IT · ES · CA · AU" },
    { id: "EU",     name: "European Union",     tag: "Aggregate" },
    { id: "ROW",    name: "Rest of World",      tag: "Aggregate" }
  ],

  categories: [
    { id: "collectibles",        name: "Collectibles",            parent: null },
    { id: "collectibles_tc",     name: "Trading Cards",           parent: "collectibles" },
    { id: "collectibles_sports", name: "Sports Memorabilia",      parent: "collectibles" },
    { id: "collectibles_coins",  name: "Coins & Currency",        parent: "collectibles" },
    { id: "fashion",             name: "Fashion",                 parent: null },
    { id: "fashion_sneakers",    name: "Sneakers",                parent: "fashion" },
    { id: "fashion_handbags",    name: "Handbags & Accessories",  parent: "fashion" },
    { id: "fashion_watches",     name: "Watches",                 parent: "fashion" },
    { id: "pna",                 name: "Parts & Accessories",     parent: null },
    { id: "electronics",         name: "Electronics",             parent: null },
    { id: "home",                name: "Home & Garden",           parent: null },
    { id: "business",            name: "Business & Industrial",   parent: null }
  ],

  timeframeTypes: [
    { id: "rw", short: "RW", name: "Retail Week",     hint: "Week-over-week motion" },
    { id: "m",  short: "M",  name: "Calendar Month",  hint: "Monthly trend" },
    { id: "q",  short: "Q",  name: "Calendar Quarter", hint: "Quarterly outlook" }
  ],

  periods: {
    rw: [
      "2026 RW21", "2026 RW20", "2026 RW19", "2026 RW18",
      "2026 RW17", "2026 RW16", "2026 RW15", "2026 RW14",
      "2026 RW13", "2026 RW12", "2026 RW11", "2026 RW10"
    ],
    m: [
      "2026 M4", "2026 M3", "2026 M2", "2026 M1",
      "2025 M12", "2025 M11", "2025 M10", "2025 M9"
    ],
    q: [
      "2026 Q2", "2026 Q1", "2025 Q4", "2025 Q3", "2025 Q2", "2025 Q1"
    ]
  },

  templates: [
    {
      id: "tpl1",
      title: "Trading Cards · US weekly pulse",
      domain: "fc",
      filters: { region: "US", category: "collectibles_tc", timeframeType: "rw", timeframeDetail: "2026 RW20" },
      eyebrow: "Hot category"
    },
    {
      id: "tpl2",
      title: "Sneakers · Big 3 monthly outlook",
      domain: "fc",
      filters: { region: "BIG3", category: "fashion_sneakers", timeframeType: "m", timeframeDetail: "2026 M3" },
      eyebrow: "Cross-market"
    },
    {
      id: "tpl3",
      title: "Global · EU quarter close",
      domain: "ga",
      filters: { region: "EU", timeframeType: "q", timeframeDetail: "2026 Q1" },
      eyebrow: "Executive view"
    },
    {
      id: "tpl4",
      title: "Watches · UK velocity check",
      domain: "fc",
      filters: { region: "UK", category: "fashion_watches", timeframeType: "rw", timeframeDetail: "2026 RW20" },
      eyebrow: "Drill-down"
    }
  ],

  recent: [
    { id: "r1", who: "You",         when: "2 hours ago",  domain: "fc", crumbs: ["FC", "US", "Trading Cards", "2026 RW20"] },
    { id: "r2", who: "You",         when: "Yesterday",    domain: "fc", crumbs: ["FC", "Big 3", "Sneakers", "2026 M3"] },
    { id: "r3", who: "M. Okafor",   when: "2 days ago",   domain: "ga", crumbs: ["Global", "EU", "2026 Q1"] },
    { id: "r4", who: "You",         when: "Last week",    domain: "fc", crumbs: ["FC", "UK", "Watches", "2026 RW18"] }
  ]
};
