import type { IndustrySlug } from './constants';

export const dashboardData = {
  marketOverview: [
    { name: 'S&P 500', value: '5,433.74', change: '+21.43', changePercent: '+0.39%' },
    { name: 'DOW', value: '38,778.10', change: '-57.94', changePercent: '-0.15%' },
    { name: 'NASDAQ', value: '17,857.02', change: '+152.11', changePercent: '+0.86%' },
  ],
  topMovers: [
    { ticker: 'TSLA', price: '184.88', change: '+9.86', changePercent: '+5.63%' },
    { ticker: 'LLY', price: '890.11', change: '+45.03', changePercent: '+5.33%' },
    { ticker: 'AVGO', price: '1,735.02', change: '+65.98', changePercent: '+3.95%' },
    { ticker: 'BX', price: '124.78', change: '-4.31', changePercent: '-3.34%' },
    { ticker: 'GM', price: '47.58', change: '-1.02', changePercent: '-2.10%' },
  ],
  economicCalendar: [
    { time: '08:30 ET', event: 'US CPI (MoM) (Dec)', importance: 'High' },
    { time: '10:00 ET', event: 'US Consumer Sentiment (Jan)', importance: 'Medium' },
    { time: '14:00 ET', event: 'FOMC Meeting Minutes', importance: 'High' },
  ],
  currencyRates: [
    { pair: 'EUR/USD', rate: '1.0735', change: '-0.0008' },
    { pair: 'USD/JPY', rate: '157.71', change: '+0.45' },
    { pair: 'GBP/USD', rate: '1.2704', change: '-0.0011' },
  ],
  commodities: [
    { name: 'Crude Oil (WTI)', price: '81.55', change: '+0.92' },
    { name: 'Gold', price: '2,325.80', change: '-7.20' },
    { name: 'Natural Gas', price: '2.91', change: '+0.03' },
  ],
  breakingNews: [
    "MAJOR: New Federal Tax Law Targets Large Commercial Property Holdings - Jan 5, 2026, 11:47 AM",
    "FDA Approves Breakthrough Alzheimer's Treatment From Eli Lilly - Jan 5, 2026",
    "Quick Service Chains Invest $4.5B in Automation Technology - Jan 5, 2026",
    "Pentagon Awards $12.4B in New Contracts Across Multiple Platforms - Jan 5, 2026",
    "EV Tax Credit Modifications Take Effect, Impacting Consumer Choices - Jan 5, 2026",
  ]
};

export const industryData = {
  'aerospace-defense': {
    name: 'Aerospace & Defense',
    score: 76,
    metrics: [
      { name: 'Market Cap', value: '$892B', change: '+3.2%', positive: true, data: [6, 5, 11, 9, 13, 10, 14] },
      { name: 'Defense Spending', value: '$886B', change: '+5.1%', positive: true, data: [8, 9, 7, 10, 12, 13, 15] },
      { name: 'Commercial Orders', value: '1,247', change: '+8.3%', positive: true, data: [5, 6, 8, 7, 9, 11, 12] },
      { name: 'Employment', value: '2.1M', change: '+2.1%', positive: true, data: [10, 10.5, 10.8, 11, 11.2, 11.5, 11.7] },
    ],
    news: [
      { date: 'Jan 5, 2026', headline: 'Pentagon Awards $12.4B in New Contracts Across Multiple Platforms', body: 'Lockheed Martin, Northrop Grumman, Boeing secure major defense deals with focus on hypersonic weapons and space-based systems.' },
      { date: 'Jan 4, 2026', headline: 'Boeing 737 MAX Orders Surge as Airlines Expand Post-Pandemic', body: '156 new orders in Q4 2025 as United Airlines commits to 50 aircraft.' },
      { date: 'Jan 3, 2026', headline: 'Space Force Budget Increase Signals Growing Military Space Investment', body: '$30B allocation for FY 2026, prioritizing satellite surveillance and space defense.' },
      { date: 'Dec 28, 2025', headline: 'Supply Chain Stabilization Improves Delivery Timelines', body: 'Titanium shortages easing, leading to a 23% increase in on-time deliveries.' },
      { date: 'Dec 20, 2025', headline: 'Raytheon-Northrop Merger Talks Resurface Amid Consolidation Pressure', body: 'Potential merger could create a new industry giant, reshaping the competitive landscape.' },
    ],
    keyPlayers: ['Lockheed Martin (LMT)', 'Boeing (BA)', 'Northrop Grumman (NOC)', 'Raytheon (RTX)', 'General Dynamics (GD)'],
    externalLinks: [
      { title: 'Defense News', url: '#' },
      { title: 'Aviation Week', url: '#' },
      { title: 'Breaking Defense', url: '#' },
    ]
  },
  'automotive': {
    name: 'Automotive',
    score: 62,
    metrics: [
      { name: 'Market Cap', value: '$1.2T', change: '-1.8%', positive: false, data: [15, 13, 12, 10, 8, 9, 8] },
      { name: 'EV Sales', value: '4.2M', change: '+31%', positive: true, data: [5, 7, 9, 11, 13, 15, 18] },
      { name: 'Total Vehicle Sales', value: '15.8M', change: '-3.2%', positive: false, data: [18, 17, 16.5, 16, 15.5, 15.8, 15.5] },
      { name: 'Consumer Confidence', value: '58.3', change: '-9.0%', positive: false, data: [70, 68, 65, 64, 62, 60, 58] },
    ],
    news: [
      { date: 'Jan 5, 2026', headline: 'EV Tax Credit Modifications Take Effect January 1st', body: 'New income caps and battery sourcing requirements impact consumer purchasing decisions in Q1 2026.' },
      { date: 'Jan 4, 2026', headline: 'Tesla Cuts Prices Across Model Lineup Amid Growing Competition', body: 'Average 7% reduction; Rivian and Lucid follow suit.' },
      { date: 'Jan 2, 2026', headline: 'UAW Contract Negotiations Impact Production Schedules', body: 'GM, Ford, Stellantis face wage pressure, leaving Q1 production outlook uncertain.' },
      { date: 'Dec 30, 2025', headline: 'Chinese EV Makers Eye U.S. Market Entry Despite Tariffs', body: 'BYD, NIO exploring manufacturing partnerships, potentially disrupting the domestic market.' },
      { date: 'Dec 18, 2025', headline: 'Auto Loan Delinquencies Rise to 5-Year High', body: '2.9% of loans 90+ days past due, with the subprime segment particularly stressed.' },
    ],
    keyPlayers: ['Tesla (TSLA)', 'GM (GM)', 'Ford (F)', 'Toyota (TM)', 'Stellantis (STLA)'],
    externalLinks: [
      { title: 'Automotive News', url: '#' },
      { title: 'InsideEVs', url: '#' },
      { title: 'WardsAuto', url: '#' },
    ]
  },
  'healthcare': {
    name: 'Healthcare',
    score: 81,
    metrics: [
      { name: 'Market Cap', value: '$4.8T', change: '+7.2%', positive: true, data: [10, 12, 11, 13, 15, 14, 16] },
      { name: 'Drug Pipeline', value: '1,892', change: '+12%', positive: true, data: [8, 9, 10, 11, 12, 13, 14] },
      { name: 'Medicare Enrollment', value: '67M', change: '+4.1%', positive: true, data: [60, 61, 62, 63, 64, 65, 67] },
      { name: 'Healthcare Spending', value: '$4.5T', change: '+3.8%', positive: true, data: [4, 4.1, 4.2, 4.3, 4.35, 4.4, 4.5] },
    ],
    news: [
      { date: 'Jan 5, 2026', headline: "FDA Approves Breakthrough Alzheimer's Treatment", body: "Eli Lilly's new therapy shows 43% cognitive decline reduction, with expected $6B annual revenue by 2028." },
      { date: 'Jan 4, 2026', headline: 'Medicare Advantage Enrollment Surges Past Projections', body: '34M enrollees in 2026 (52% of eligible beneficiaries) as insurers expand plan offerings.' },
      { date: 'Jan 3, 2026', headline: 'Hospital Systems Consolidate Amid Reimbursement Pressures', body: '12 major mergers announced in Q4 2025, while rural hospitals face closure risks.' },
      { date: 'Dec 29, 2025', headline: 'GLP-1 Weight Loss Drugs Generate $20B in Revenue', body: 'Novo Nordisk and Eli Lilly dominate the market as insurance coverage debates intensify.' },
      { date: 'Dec 22, 2025', headline: 'Telehealth Utilization Stabilizes at 15% of All Visits', body: 'Down from a pandemic peak of 38%, hybrid care models are emerging as the new standard.' },
    ],
    keyPlayers: ['UnitedHealth (UNH)', 'Johnson & Johnson (JNJ)', 'Pfizer (PFE)', 'Eli Lilly (LLY)', 'CVS Health (CVS)'],
    externalLinks: [
      { title: 'Fierce Healthcare', url: '#' },
      { title: 'STAT News', url: '#' },
      { title: 'Modern Healthcare', url: '#' },
    ]
  },
  'real-estate': {
    name: 'Real Estate',
    score: 58,
    isDeclining: true,
    metrics: [
      { name: 'Market Cap', value: '$3.4T', change: '-4.3%', positive: false, data: [15, 13, 12, 10, 8, 9, 8] },
      { name: 'Commercial Vacancy', value: '18.2%', change: '+29%', positive: false, data: [14.1, 15, 16, 17, 17.5, 18, 18.2] },
      { name: 'Home Sales', value: '4.9M', change: '-8.7%', positive: false, data: [5.5, 5.4, 5.2, 5.1, 5.0, 4.95, 4.9] },
      { name: 'REIT Performance', value: '-2.4%', change: 'YTD', positive: false, data: [10, 9, 8, 7, 5, 4, 3] },
    ],
    breakingNews: {
      headline: "MAJOR: New Federal Tax Law Targets Large Commercial Property Holdings",
      timestamp: "Jan 5, 2026, 11:47 AM",
      summary: "Emergency tax legislation passed by Congress introduces a 3.5% annual federal property tax on commercial real estate portfolios exceeding $500M in value, effective April 1, 2026.",
      impact: [
        "Estimated $12-18B annual tax burden on institutional investors.",
        "REITs and pension funds managing $2T+ in commercial assets directly affected.",
        "Office buildings and retail properties particularly vulnerable due to existing vacancy pressures.",
        "CRITICAL: Major portfolios must restructure by March 31 or face significant quarterly tax obligations."
      ],
      bankImplications: {
        title: "Bank Implications:",
        points: [
          "Clients with $500M+ portfolios need IMMEDIATE strategy review.",
          "Options: Asset divestitures, REIT conversion analysis, portfolio restructuring, tax-efficient entity formation.",
          "Financing needs for restructuring transactions expected to surge."
        ]
      },
      quote: {
        text: "Portfolio managers with exposure above the $500M threshold have less than 90 days to implement tax mitigation strategies or face unprecedented tax liabilities that could erode 15-20% of annual NOI.",
        source: "National Real Estate Tax Council"
      }
    },
    news: [
      { date: 'Jan 5, 2026, 2:15 PM', headline: 'Commercial Property Owners Scramble as New Tax Deadline Looms', body: 'Initial analysis suggests 847 institutional portfolios affected. Legal challenges expected but unlikely to delay April implementation.' },
      { date: 'Jan 4, 2026', headline: 'Office-to-Residential Conversions Hit Record High', body: '127 conversion projects underway in major metros, with NYC leading at 34 projects totaling 8.2M sq ft.' },
      { date: 'Jan 3, 2026', headline: 'Multifamily Rent Growth Slows to 2.1% Amid New Supply', body: 'Inventory additions outpace demand in Sun Belt markets, bringing concessions back to competitive markets.' },
      { date: 'Jan 2, 2026', headline: 'Industrial Real Estate Remains Bright Spot with 6.8% Vacancy', body: 'E-commerce drives continued demand for logistics space, with average lease rates up 11% YoY.' },
      { date: 'Dec 30, 2025', headline: 'Regional Bank CRE Loan Portfolios Under Fed Scrutiny', body: '$1.8T in CRE loans face increased regulatory review and higher capital reserve requirements.' },
    ],
    keyPlayers: ['Blackstone (BX)', 'Brookfield (BAM)', 'Prologis (PLD)', 'Simon Property Group (SPG)', 'Equity Residential (EQR)'],
    marketData: {
      charts: [
        { title: 'Commercial Vacancy Rate (5-Year Trend)', dataKey: 'vacancy', data: [{ year: '2022', vacancy: 14.1 }, { year: '2023', vacancy: 15.5 }, { year: '2024', vacancy: 16.8 }, { year: '2025', vacancy: 17.5 }, { year: '2026', vacancy: 18.2 }] },
        { title: 'REIT Index vs. S&P 500 (YTD)', dataKey: ['reit', 'sp500'], data: [{ month: 'Jul', reit: -1.5, sp500: 2.1 }, { month: 'Aug', reit: -2.0, sp500: 1.5 }, { month: 'Sep', reit: -3.1, sp500: 0.5 }, { month: 'Oct', reit: -2.8, sp500: 1.8 }, { month: 'Nov', reit: -2.5, sp500: 3.0 }, { month: 'Dec', reit: -2.4, sp500: 4.5 }] },
        { title: 'Transaction Volume ($B)', dataKey: 'volume', data: [{ quarter: 'Q1-25', volume: 150 }, { quarter: 'Q2-25', volume: 135 }, { quarter: 'Q3-25', volume: 110 }, { quarter: 'Q4-25', volume: 99 }] },
      ]
    },
    externalLinks: [
      { title: 'Full Text: Commercial Property Tax Act of 2026', url: '#' },
      { title: 'Tax Restructuring Guide for Large Portfolios', url: '#' },
      { title: 'REIT Industry Response to New Legislation', url: '#' },
    ]
  },
  'restaurants': {
    name: 'Restaurants',
    score: 69,
    metrics: [
      { name: 'Market Cap', value: '$384B', change: '+2.1%', positive: true, data: [10, 8, 11, 9, 12, 10, 13] },
      { name: 'Same-Store Sales', value: '+3.8%', change: '', positive: true, data: [2, 2.5, 3, 3.2, 3.5, 3.7, 3.8] },
      { name: 'Labor Cost Index', value: '112.4', change: '+4.2%', positive: false, data: [100, 102, 104, 106, 108, 110, 112.4] },
      { name: 'Consumer Spending', value: '$898B', change: '', positive: true, data: [850, 860, 870, 880, 885, 890, 898] },
    ],
    news: [
      { date: 'Jan 5, 2026', headline: 'Quick Service Chains Invest $4.5B in Automation Technology', body: "McDonald's and Chipotle lead robotics adoption to offset rising labor costs." },
      { date: 'Jan 4, 2026', headline: 'Ghost Kitchen Market Consolidates After Rapid Expansion', body: 'CloudKitchens acquires 3 regional competitors as 23% of restaurant orders become delivery-only.' },
      { date: 'Jan 1, 2026', headline: 'Minimum Wage Increases Take Effect in 18 States', body: '$15-$16/hour becomes the new baseline in major markets, forcing franchisees to adjust pricing and hours.' },
      { date: 'Dec 28, 2025', headline: 'Plant-Based Menu Items See 28% Growth', body: 'Beyond Meat and Impossible Foods expand partnerships as the fast-casual segment drives adoption.' },
      { date: 'Dec 19, 2025', headline: 'Restaurant Bankruptcy Filings Down 40% YoY', body: 'Industry recovery from pandemic disruptions appears complete, with independent restaurants gaining market share.' },
    ],
    keyPlayers: ["McDonald's (MCD)", 'Starbucks (SBUX)', 'Yum! Brands (YUM)', 'Chipotle (CMG)', 'Restaurant Brands (QSR)'],
    externalLinks: [
      { title: 'Restaurant Business', url: '#' },
      { title: "Nation's Restaurant News", url: '#' },
      { title: 'QSR Magazine', url: '#' },
    ]
  },
} as const;


export type IndustryData = typeof industryData[IndustrySlug];
