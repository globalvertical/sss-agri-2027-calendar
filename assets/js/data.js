/* ============================================================
   THE LANDING ALMANAC — data layer
   Prepared for SSS AGRI IMPORT PTY LTD · Global Vertical
   All rate figures are planning benchmarks, not quotations.
   ============================================================ */

window.ALMANAC_DATA = {
  meta: {
    title: "The Landing Almanac",
    edition: "2027 Planning Edition",
    preparedFor: "SSS AGRI IMPORT PTY LTD",
    preparedBy: "Global Vertical",
    dataThrough: "1 December 2026",
    abn: "29 686 788 938",
    status: "Active · GST registered",
    base: "New South Wales, Australia"
  },

  origins: [
    {
      id: "tianjin",
      name: "Tianjin",
      code: "CNTSN",
      region: "North China",
      transit: { brisbane: 33, sydney: 29, melbourne: 29 },
      worst: { brisbane: 43, sydney: 39, melbourne: 38 },
      adjustment: 180,
      note: "North China gateway for the client's core suppliers. Often routed direct or via Qingdao on Australia east-coast loops."
    },
    {
      id: "qingdao",
      name: "Qingdao",
      code: "CNTAO",
      region: "Shandong",
      transit: { brisbane: 38, sydney: 30, melbourne: 28 },
      worst: { brisbane: 47, sydney: 41, melbourne: 38 },
      adjustment: 120,
      note: "The upgraded A3X loop links Qingdao, Shanghai, Shekou, Melbourne and Sydney. Allow a longer runway."
    },
    {
      id: "ningbo",
      name: "Ningbo",
      code: "CNNGB",
      region: "Zhejiang",
      transit: { brisbane: 29, sydney: 24, melbourne: 24 },
      worst: { brisbane: 40, sydney: 35, melbourne: 35 },
      adjustment: -50,
      note: "One of the most consistent load ports for Australia, with a slight rate advantage over Shanghai."
    },
    {
      id: "shanghai",
      name: "Shanghai",
      code: "CNSHA",
      region: "Yangtze River Delta",
      transit: { brisbane: 31, sydney: 25, melbourne: 25 },
      worst: { brisbane: 41, sydney: 37, melbourne: 37 },
      adjustment: 0,
      note: "The widest choice of east-coast services. Maersk Qilin now runs Shanghai–Sydney in 14 days."
    }
  ],

  destinations: [
    {
      id: "brisbane",
      name: "Brisbane",
      code: "AUBNE",
      state: "QLD",
      stateName: "Queensland",
      buffer: 7,
      rateAdjustment: 180,
      note: "The longest east-coast transit and the most weather-sensitive arrival. Build in a week of landside buffer."
    },
    {
      id: "sydney",
      name: "Sydney",
      code: "AUSYD",
      state: "NSW",
      stateName: "New South Wales",
      buffer: 5,
      rateAdjustment: 0,
      note: "The fastest east-coast gate and the deepest warehouse market. Book equipment early in Q3."
    },
    {
      id: "melbourne",
      name: "Melbourne",
      code: "AUMEL",
      state: "VIC",
      stateName: "Victoria",
      buffer: 5,
      rateAdjustment: -60,
      note: "A strong alternative when Sydney is congested. Port rotations can change at short notice."
    }
  ],

  products: [
    {
      id: "greenhouse",
      name: "Greenhouse",
      short: "Protected cropping",
      leadTime: 90,
      season: [42, 64, 90, 96, 86, 62, 55, 82, 100, 92, 68, 42],
      seasonWindow: "Autumn installs · early-spring builds",
      copy: "Tunnel frames, protected-cropping systems and growing structures. The buying season splits into autumn installs and the early-spring build, so the best container is often the one that lands a month before the nursery needs it.",
      fieldNote: "Fabrication lead time is long. Lock the factory slot before you fall in love with a sailing date.",
      bmsb: 4,
      icon: "greenhouse"
    },
    {
      id: "pots",
      name: "Plastic pots",
      short: "Nursery & propagation",
      leadTime: 60,
      season: [55, 78, 95, 92, 78, 60, 68, 92, 100, 88, 68, 48],
      seasonWindow: "Propagation cycles · spring peak",
      copy: "Nursery pots, propagation trays and growing containers. Demand follows the propagation calendar, with the deepest pull through late winter and early spring. Volume is steady enough to consolidate, but colour and size mixes reward early planning.",
      fieldNote: "Pots are light but bulky. Book by volume, not weight, and confirm the 40HQ load plan.",
      bmsb: 1,
      icon: "pots"
    },
    {
      id: "trailers",
      name: "Agri trailers",
      short: "Farm handling",
      leadTime: 75,
      season: [68, 82, 90, 78, 62, 54, 72, 88, 98, 100, 86, 64],
      seasonWindow: "Hay, grain & harvest cycles",
      copy: "Agricultural trailers and farm-handling equipment. Demand tracks hay, grain and harvest cycles, so delivery timing matters as much as freight price. Steel and machinery can attract biosecurity scrutiny; paperwork should travel with the cargo.",
      fieldNote: "A trailer that lands after the harvest is a trailer that waits. Protect the pre-season window.",
      bmsb: 4,
      icon: "trailer"
    }
  ],

  /* Monthly all-in benchmark, China base port → Sydney, 40HQ.
     Low/high band is built from carrier-published 2026 rate actions
     and independent market checks. See the source ledger. */
  rates: [
    { month: 0,  low: 2650, high: 2950, event: "Early-year rates hold near US$2,692/FEU. Pre-CNY space tightens.", stamp: "Open" },
    { month: 1,  low: 2500, high: 2900, event: "Post-CNY demand softens. ANL lifts its PSS to US$300/FEU from 1 February.", stamp: "Low" },
    { month: 2,  low: 2550, high: 3000, event: "MSC applies a US$300/TEU GRI from 1 March. The market resets quietly.", stamp: "Low" },
    { month: 3,  low: 2650, high: 3150, event: "Q2 demand builds. Carriers begin signalling a firmer May.", stamp: "Fair" },
    { month: 4,  low: 2800, high: 3350, event: "ANL rate restoration on 15 May: +US$300/20ft and +US$600/40ft.", stamp: "Fair" },
    { month: 5,  low: 3400, high: 3950, event: "China–Australia FCL climbs 15–25% month on month.", stamp: "High" },
    { month: 6,  low: 4100, high: 4600, event: "Two US$500/TEU GRIs and PSS. Maersk Qilin launches 24 July.", stamp: "High" },
    { month: 7,  low: 4300, high: 4850, event: "Rates stay firm. Blank sailings near 11.2%. Hapag-Lloyd PSS from 22 August.", stamp: "High" },
    { month: 8,  low: 5300, high: 6100, event: "Two US$500/TEU GRIs; BMSB season starts. Export volume surges.", stamp: "Peak" },
    { month: 9,  low: 5700, high: 6500, event: "Golden Week crunch. ANL restoration 15 October, MSC GRI 20 October. Peak rates.", stamp: "Peak" },
    { month: 10, low: 5400, high: 6200, event: "ANL adds US$1,000/FEU and Maersk adds a US$1,000/FEU PSS. Easing begins late.", stamp: "Peak" },
    { month: 11, low: 4700, high: 5400, event: "Origin conditions improve. The pre-CNY rush starts building for 2027.", stamp: "High" }
  ],

  /* China exports to Australia, RMB billion per month, 2026.
     Jan–Oct actual / derived from GACC monthly releases.
     November–December have not yet been released. */
  volumes: [
    { month: 0,  value: 466.9, mom: null, approx: true, note: "Derived from the Jan–Aug cumulative total." },
    { month: 1,  value: 431.0, mom: -7.7, approx: true, note: "Lunar New Year softness." },
    { month: 2,  value: 450.0, mom: 4.4, approx: true, note: "Post-holiday restart." },
    { month: 3,  value: 476.0, mom: 5.8, approx: true, note: "Q2 cargo build begins." },
    { month: 4,  value: 526.6, mom: 10.6, approx: false, note: "Pre-summer pull." },
    { month: 5,  value: 540.0, mom: 2.5, approx: false, note: "Steady mid-year flow." },
    { month: 6,  value: 518.0, mom: -4.1, approx: true, note: "A small July pause." },
    { month: 7,  value: 504.5, mom: -2.6, approx: false, note: "The quiet before the Q3 surge." },
    { month: 8,  value: 626.2, mom: 24.1, approx: false, note: "Pre-Golden Week surge." },
    { month: 9,  value: 541.8, mom: -13.5, approx: false, note: "Golden Week interruption." },
    { month: 10, value: null, pending: true, note: "November data not yet released." },
    { month: 11, value: null, pending: true, note: "December data not yet released." }
  ],

  holidays: {
    CN: [
      { start: "2027-01-01", end: "2027-01-03", name: "New Year", days: 3, impact: "Ports and factories slow; documentation desks close.", major: false },
      { start: "2027-02-05", end: "2027-02-13", name: "Spring Festival", days: 9, impact: "Factories, trucking and customs support pause. Book space by mid-January.", major: true },
      { start: "2027-04-03", end: "2027-04-05", name: "Qingming", days: 3, impact: "A short factory break; expect a small pre-holiday spike.", major: false },
      { start: "2027-05-01", end: "2027-05-05", name: "Labour Day", days: 5, impact: "Five-day pause; production restarts on 6 May.", major: true },
      { start: "2027-06-09", end: "2027-06-09", name: "Dragon Boat", days: 1, impact: "A one-day closure; little impact on sailings.", major: false },
      { start: "2027-09-15", end: "2027-09-15", name: "Mid-Autumn", days: 1, impact: "A one-day closure, stacked onto pre-Golden Week pressure.", major: false },
      { start: "2027-10-01", end: "2027-10-07", name: "National Day", days: 7, impact: "Golden Week: factories close and ports bunch. Book before 10 September.", major: true }
    ],
    AU: {
      national: [
        { date: "2027-01-01", name: "New Year's Day", impact: "Freight desks and government offices closed." },
        { date: "2027-01-26", name: "Australia Day", impact: "National public holiday; reduced office and carrier support." },
        { date: "2027-03-26", name: "Good Friday", impact: "Four-day Easter closure; port and customs operations thin." },
        { date: "2027-03-27", name: "Easter Saturday", impact: "Easter weekend; landside activity slows." },
        { date: "2027-03-28", name: "Easter Sunday", impact: "Easter weekend; landside activity slows." },
        { date: "2027-03-29", name: "Easter Monday", impact: "Easter Monday; offices and trucking resume slowly." },
        { date: "2027-04-26", name: "Anzac Day (observed)", impact: "Public holiday; some carriers run reduced operations." },
        { date: "2027-12-27", name: "Christmas Day (observed)", impact: "National shutdown; container parks and warehouses fill." },
        { date: "2027-12-28", name: "Boxing Day (observed)", impact: "National shutdown; receiving docks stay closed." }
      ],
      QLD: [
        { date: "2027-05-03", name: "Labour Day", impact: "Queensland public holiday; landside and office delays." },
        { date: "2027-08-11", name: "Ekka People's Day", impact: "Brisbane show holiday; local transport and receiving desks slow." },
        { date: "2027-10-04", name: "King's Birthday", impact: "Queensland public holiday; terminal operations continue." }
      ],
      NSW: [
        { date: "2027-06-14", name: "King's Birthday", impact: "NSW public holiday; office support is thin." },
        { date: "2027-10-04", name: "Labour Day", impact: "NSW public holiday; terminal operations continue." }
      ],
      VIC: [
        { date: "2027-03-08", name: "Labour Day", impact: "Victorian public holiday; office and landside delays." },
        { date: "2027-06-14", name: "King's Birthday", impact: "Victorian public holiday; office support is thin." },
        { date: "2027-09-24", name: "AFL Grand Final Friday", impact: "Tentative Victorian public holiday; confirm the date." },
        { date: "2027-11-02", name: "Melbourne Cup", impact: "Victoria pauses; port operations run with reduced support." }
      ]
    }
  },

  monthEditorial: [
    { title: "The early door", line: "Before the red envelope, space tightens. The rate is still soft, but the runway is crowded.", season: "Autumn / summer", kicker: "Pre-CNY pressure" },
    { title: "After the red envelope", line: "The cheapest month of the year. Factories restart after 13 February; the first clean sailing is the value window.", season: "Autumn", kicker: "Lowest benchmark" },
    { title: "The autumn window", line: "Planting begins. A March landing catches the autumn nursery and install season before the winter slow-down.", season: "Autumn", kicker: "Season opens" },
    { title: "The bridge", line: "Rates are still reasonable, but Easter slows the docks for four days. Build the buffer into the landing.", season: "Autumn / winter", kicker: "Easter pause" },
    { title: "The quiet build", line: "Book before the Q2 demand pulse. Queensland pauses for Labour Day on 3 May.", season: "Winter prep", kicker: "Before the pulse" },
    { title: "The last easy rate", line: "June is the last month before the Q3 climb. Dragon Boat is a one-day pause, not a reason to wait.", season: "Early spring build", kicker: "Last soft rate" },
    { title: "The Q3 turn", line: "Peak-season pricing arrives. If you need spring stock, this is the expensive door — but it still lands in time.", season: "Spring build", kicker: "Q3 pricing" },
    { title: "The spring landing", line: "The best seasonal arrival of the year, at a premium. Ekka slows Brisbane on 11 August.", season: "Spring peak", kicker: "Best landing" },
    { title: "The volume surge", line: "China exports to Australia jump in September. Carriers add GRIs; book before the Christmas window closes.", season: "Spring / summer", kicker: "Demand peak" },
    { title: "The peak", line: "Golden Week, tight space and the year's highest rates. Only urgent cargo should sail now.", season: "Summer crop", kicker: "Highest rates" },
    { title: "The last call", line: "Rates ease, but Christmas shutdowns loom. The last useful landing is before 10 December.", season: "Summer / planning", kicker: "Christmas cutoff" },
    { title: "The reset", line: "Ports slow and offices close. Use the quiet to build the first-quarter plan for 2028.", season: "Planning", kicker: "Year-end reset" }
  ],

  carrierMoves: [
    { carrier: "Maersk", action: "New Qilin service", effective: "24 Jul 2026", value: "Shanghai–Sydney in 14 days", tag: "Network", sourceId: "maersk-qilin" },
    { carrier: "CMA CGM / ANL", action: "Rate restoration", effective: "15 May 2026", value: "+US$300 / 20ft · +US$600 / 40ft", tag: "Rate", sourceId: "anl-may" },
    { carrier: "ANL", action: "Rate restoration", effective: "15 Jul 2026", value: "+US$500 / 20ft · +US$1,000 / 40ft", tag: "Rate", sourceId: "anl-jul" },
    { carrier: "Hapag-Lloyd", action: "Peak season surcharge", effective: "22 Aug 2026", value: "US$500 / TEU", tag: "Surcharge", sourceId: "hapag" },
    { carrier: "MSC", action: "General rate increase", effective: "20 Oct 2026", value: "US$500 / TEU", tag: "Rate", sourceId: "msc" },
    { carrier: "ANL", action: "Rate restoration", effective: "1 Nov 2026", value: "+US$500 / 20ft · +US$1,000 / 40ft", tag: "Rate", sourceId: "anl-nov" },
    { carrier: "Maersk", action: "Peak season surcharge", effective: "1 Nov 2026", value: "US$500 / 20ft · US$1,000 / 40ft", tag: "Surcharge", sourceId: "maersk-pss" },
    { carrier: "COSCO / OOCL / ANL", action: "A3X service upgrade", effective: "Jul 2026", value: "Qingdao–Shanghai–Shekou–Melbourne–Sydney", tag: "Network", sourceId: "cosco" }
  ],

  sources: [
    { id: "kln-jun", label: "KLN Oceania — China–Australia FCL rates, June 2026", kind: "Market check", url: "https://info.oceania.kln.com/customer-advisory/fcl-shipping-rates-june-2026" },
    { id: "kln-jul", label: "KLN Oceania — China–Australia FCL rates, July 2026", kind: "Market check", url: "https://info.oceania.kln.com/customer-advisory/fcl-shipping-rates-from-china-to-australia-july-2026-outlook" },
    { id: "kln-aug", label: "KLN Oceania — China–Australia FCL rates, August 2026", kind: "Market check", url: "https://info.oceania.kln.com/customer-advisory/fcl-shipping-rates-from-china-to-australia-august-2026-outlook" },
    { id: "kln-sep", label: "KLN Oceania — China–Australia FCL rates & transit times, September 2026", kind: "Market check", url: "https://info.oceania.kln.com/customer-advisory/fcl-shipping-rates-from-china-to-australia-september-2026-outlook" },
    { id: "kln-oct", label: "KLN Oceania — China–Australia FCL rates, October 2026", kind: "Market check", url: "https://info.oceania.kln.com/customer-advisory/fcl-shipping-rates-from-china-to-australia-october-2026-outlook" },
    { id: "kln-nov", label: "KLN Oceania — China–Australia FCL rates, November 2026", kind: "Market check", url: "https://info.oceania.kln.com/customer-advisory/fcl-shipping-rates-from-china-to-australia-november-2026-outlook" },
    { id: "kln-dec", label: "KLN Oceania — China–Australia FCL rates, December 2026", kind: "Market check", url: "https://info.oceania.kln.com/customer-advisory/fcl-shipping-rates-from-china-to-australia-december-2026-outlook" },
    { id: "anl-may", label: "ANL (CMA CGM) — Asia to Australia rate restoration, 15 May 2026", kind: "Carrier notice", url: "https://www.anl.com.au/news/3520/asia-to-australia-rate-restoration" },
    { id: "anl-jul", label: "ANL — Asia to Australia rate restoration, 15 July 2026", kind: "Carrier notice", url: "https://www.anl.com.sg/news/3609/asia-to-australia-rate-restoration" },
    { id: "anl-nov", label: "ANL — North East Asia to Australia rate restoration, 1 November 2026", kind: "Carrier notice", url: "https://www.anl.com.au/local/australia/news/900/north-east-asia-to-australia-rate-restoration" },
    { id: "maersk-qilin", label: "Maersk — Qilin China–Australia service, from 24 July 2026", kind: "Carrier notice", url: "https://www.maersk.com.cn/fr-fr/news/articles/2026/05/22/maersk-qilin-service-china-australia-launch" },
    { id: "maersk-pss", label: "Maersk — Peak season surcharge, Asia to Oceania, 1 November 2026", kind: "Carrier notice", url: "https://campaigns.maersk.com/ja-jp/news/articles/2026/10/01/peak-season-surcharge-asia-to-oceania" },
    { id: "hapag", label: "Hapag-Lloyd — Far East to Australia PSS, from 22 August 2026", kind: "Carrier notice", url: "https://www.worldports.org/hapag-lloyd-applies-new-pss-from-far-east-to-australia/" },
    { id: "msc", label: "MSC — Asia to Oceania GRI, 20 October 2026", kind: "Carrier notice", url: "https://www.chrobinson.jp/zh-cn/chrglobal/resources/insights-and-advisories/client-advisories/2026q4/10-09-26-client-advisory-gri-asia-oceania/" },
    { id: "cosco", label: "COSCO SHIPPING — upgraded A3X East Australia service, 2026", kind: "Carrier notice", url: "https://www.worldports.org/cosco-shipping-holdings-launches-upgraded-a3x-east-australia-service/" },
    { id: "gacc-oct", label: "GACC monthly country table, October 2026 — compiled by Gotohui", kind: "Cargo flow", url: "https://www.gotohui.com/trade/list/191970.html" },
    { id: "gacc-aug", label: "GACC monthly country table, August 2026 — compiled by Gotohui", kind: "Cargo flow", url: "https://www.gotohui.com/trade/list/191709.html" },
    { id: "gacc-sep", label: "China exports to Australia, January–September 2026 — Gotohui", kind: "Cargo flow", url: "https://www.gotohui.com/trade/list/191805.html" },
    { id: "cn-holidays", label: "State Council of China — 2027 public holiday schedule", kind: "Calendar", url: "https://www.gov.cn/zhengce/zhengceku/202611/content_7085102.htm" },
    { id: "qld-holidays", label: "Queensland Government — 2027 public holidays", kind: "Calendar", url: "https://www.qld.gov.au/recreation/travel/holidays/public" },
    { id: "nsw-holidays", label: "NSW Government — 2026–27 public holidays", kind: "Calendar", url: "https://www.nsw.gov.au/about-nsw/public-holidays" },
    { id: "ekka", label: "Royal Queensland Show — 2027 dates and Brisbane public holiday", kind: "Calendar", url: "https://www.ekka.com.au/dates/" },
    { id: "abr", label: "Australian Business Register — SSS Agri Import Pty Ltd", kind: "Client record", url: "https://abr.business.gov.au/ABN/View?abn=29686788938" }
  ]
};
