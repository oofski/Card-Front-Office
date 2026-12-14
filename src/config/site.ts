// ---------------------------------------------------------------------------
// Brand settings. The product name is NOT final: change `name` (and `domain`)
// here and every page, title, meta tag and email address follows.
// ---------------------------------------------------------------------------
const name = 'Card Front Office'; // chosen by Sid 13 Dec 2026; earlier options: 'HobbyOps', 'Back Counter'
const domain = 'cardfrontoffice.com'; // target domain, not bought yet

export const SITE = {
  name,
  domain,
  url: `https://${domain}`,
  email: `hello@${domain}`,
  salesEmail: `sales@${domain}`,
  // Where the demo / early-access form posts. Leave empty to show the
  // confirmation without sending (preview mode). Set to a Formspree, Basin,
  // HubSpot or own-API endpoint before launch.
  formEndpoint: '',
  description:
    `${name} is revenue and operations infrastructure for card shops, resellers and distributors: purchasing, inventory, sales, live breaks, fulfillment and finance in one system of record, at a flat monthly price.`,
  tagline: 'Unified revenue and operations infrastructure for your card business.',
};

export const NAV = [
  { label: 'Product', href: '/product/' },
  {
    label: 'Solutions',
    href: '/solutions/card-shops/',
    children: [
      { label: 'Card shops', href: '/solutions/card-shops/', note: 'Stock, consignment and the counter in one place' },
      { label: 'Resellers & breakers', href: '/solutions/resellers/', note: 'Whatnot, eBay, singles and profit per break' },
      { label: 'Distributors', href: '/solutions/distributors/', note: 'POs, allotments, terms and drop-ship' },
    ],
  },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about/' },
];

export const INTEGRATIONS: { name: string; slug?: string; note: string; beta?: boolean }[] = [
  { name: 'QuickBooks', slug: 'quickbooks', note: 'Invoices, payments and credit memos sync to your books' },
  { name: 'Gmail', slug: 'gmail', note: 'Order PDFs, invoices and reminders sent from your own address' },
  { name: 'Whatnot', note: 'Ledger, packing-slip and listing files', beta: true },
  { name: 'eBay', slug: 'ebay', note: 'Order and listing files; sold prices for the Pricing add-on' },
  { name: 'Google Drive', slug: 'googledrive', note: 'Order PDFs and exports saved to your Drive' },
  { name: 'Easyship', note: 'Shipping rates and labels' },
  { name: 'Stripe', slug: 'stripe', note: 'Checkout into sales orders with the Website add-on' },
  { name: 'Gusto', slug: 'gusto', note: 'Payroll export from the time clock' },
];

export type Plan = {
  id: string;
  name: string;
  monthly: number | null;
  founding?: number;
  blurb: string;
  for: string;
  users: string;
  highlights: string[];
  cta: { label: string; href: string };
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: 'break-desk',
    name: 'Break Desk',
    monthly: 29,
    blurb: 'Everything for breaking.',
    for: 'Breakers who need break cost, packing and profit per break.',
    users: '2 users',
    highlights: [
      'Break setup at real cost',
      'Whatnot packing-slip upload and order checks',
      'Pick lists and packing bench',
      'Profit per break and streaming P&L',
      'Break planner and giveaways',
    ],
    cta: { label: 'Start for $29', href: '/demo/?plan=break-desk' },
  },
  {
    id: 'solo',
    name: 'Solo',
    monthly: 49,
    blurb: 'The whole business, for one or two people.',
    for: 'One or two people who buy, stream, sell, pack and keep the books.',
    users: '2 users',
    highlights: [
      'Everything in Break Desk',
      'Inventory by case and box, cost per box',
      'Purchase orders and supplier payments',
      'Sales orders, invoices, drop-ship',
      'QuickBooks sync and full P&L',
    ],
    cta: { label: 'Start for $49', href: '/demo/?plan=solo' },
  },
  {
    id: 'team',
    name: 'Team',
    monthly: 99,
    founding: 79,
    blurb: 'For several people selling and packing at once.',
    for: 'Shops, resellers and distributors with 3 to 15 people.',
    users: '5 users, then $12 each',
    highlights: [
      'Everything in Solo',
      'Several reps writing orders at once',
      'Stock holds, so two reps never sell the same case',
      'Roles, handoffs and per-rep reports',
      'Schedule, time clock and payroll sign-off',
    ],
    cta: { label: 'Book a demo', href: '/demo/?plan=team' },
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthly: null,
    blurb: 'For wholesale, multiple sites and custom needs.',
    for: 'Distributors, multi-location shops and unusual workflows.',
    users: 'Unlimited users',
    highlights: [
      'Everything in Team',
      'Unlimited stock locations',
      'Supplier-shop buying with weekly tabs',
      'Owner corrections with audit trail',
      'Named contact and monthly custom hours',
    ],
    cta: { label: 'Talk to sales', href: '/demo/?plan=enterprise' },
  },
];

// Feature matrix: [feature, breakDesk, solo, team, enterprise]
// true = included, false = not included, string = shown as written.
type Cell = boolean | string;
export const MATRIX: { module: string; rows: [string, Cell, Cell, Cell, Cell][] }[] = [
  { module: 'Home', rows: [
    ['Show-night view: upcoming shows and tonight’s floor', true, true, true, true],
    ['Dashboard: sold today, coming in, owed, stock on hand', false, true, true, true],
    ['Reminders, quick actions and morning brief', false, true, true, true],
    ['Who’s in today; floor home for packers and breakers', false, false, true, true],
  ]},
  { module: 'Inventory', rows: [
    ['Catalog, cases, boxes, part-cases, cost per box', false, true, true, true],
    ['Barcode scan in and out, counts, supplies', false, true, true, true],
    ['Case labels, serials, Find a box, stock movement log', false, true, true, true],
    ['Stock locations', false, '1', '3', 'Unlimited'],
  ]},
  { module: 'Purchase orders', rows: [
    ['PO board, receiving, supplier payments, supplier book', false, true, true, true],
    ['PO PDFs by email; fill a PO from a supplier’s message', false, true, true, true],
    ['On its way and in transit views', false, true, true, true],
  ]},
  { module: 'Sales orders', rows: [
    ['Sales order board, written to shipped', false, true, true, true],
    ['Order and invoice PDFs, parcels, tracking, returns', false, true, true, true],
    ['Customer and ship-to book', false, true, true, true],
    ['Drop-ship end to end', false, true, true, true],
    ['Several people writing orders at once, live on every screen', false, false, true, true],
    ['Salesperson on every order; board filtered by rep', false, false, true, true],
    ['Selling desk with stock holds', false, false, true, true],
    ['Handoffs: ready to pack, in hand, ready to ship; packing photos', false, false, true, true],
  ]},
  { module: 'Payments & QuickBooks', rows: [
    ['Record wire, ACH, check and cash, with no fees; part payments', false, true, true, true],
    ['Terms, overdue list, reminders by email and text', false, true, true, true],
    ['QuickBooks invoices, payments and credit memos', false, true, true, true],
    ['Consignment tracking', false, true, true, true],
    ['Each rep sends invoices and reminders from their own email', false, false, true, true],
  ]},
  { module: 'Shipping', rows: [
    ['Packing-slip upload, order checks and flags, pick lists, packing bench', true, true, true, true],
    ['Hand out breaks to a crew; pick-to-pack handoff', false, false, true, true],
    ['Shared bench accounts for packers', false, false, true, true],
  ]},
  { module: 'Breaks & streaming', rows: [
    ['Break setup at real cost', true, true, true, true],
    ['Giveaways, Whatnot ledger upload, profit per break', true, true, true, true],
    ['Break planner', true, true, true, true],
    ['Crew and host on each show; scheduled streams with reminders', false, false, true, true],
  ]},
  { module: 'Finance', rows: [
    ['Streaming P&L by night and month, show costs', true, true, true, true],
    ['Complete P&L by channel, month close, statements', false, true, true, true],
    ['Money screens hidden from staff by role', false, false, true, true],
    ['Owner corrections with audit trail', false, false, false, true],
  ]},
  { module: 'Reporting', rows: [
    ['Streaming reports by day, month and year', true, true, true, true],
    ['Sales and purchase reports', false, true, true, true],
    ['Sales and margin by rep; floor timing by packer', false, false, true, true],
  ]},
  { module: 'People', rows: [
    ['Users', '2', '2', '5, +$12 each', 'Unlimited'],
    ['Roles, permissions, per-person extras', false, false, true, true],
    ['Schedule with nightly phone alert', false, false, true, true],
    ['Time clock, pay rates, payroll sign-off, Gusto export', false, false, true, true],
    ['Team messages, new-hire checklist', false, false, true, true],
  ]},
  { module: 'Admin & security', rows: [
    ['Phone app, built-in manual, change log, nightly backups', true, true, true, true],
    ['Who-did-what history, phone sign-in approval', false, false, true, true],
    ['Release approval, desktop app with offline sync', false, false, false, true],
  ]},
  { module: 'Integrations', rows: [
    ['Whatnot files: ledger, packing slips, listings (beta)', true, true, true, true],
    ['eBay files, Gmail, Google Drive, Easyship', false, true, true, true],
  ]},
  { module: 'Supplier-shop buying', rows: [
    ['Weekly tab per shop, settle a week, carry unsold over', false, false, false, true],
  ]},
  { module: 'Add-ons', rows: [
    ['Website: product feed and checkout into sales orders', false, '+$49/mo', '+$49/mo', true],
    ['Pricing: eBay comps and suggested prices that keep margin', false, '+$29/mo', '+$29/mo', '+$29/mo'],
  ]},
];

export const MODULES = [
  {
    id: 'inventory',
    name: 'Inventory',
    headline: 'Inventory with a true cost basis.',
    body: 'Every box gets its own serial number at receiving, so you can trace it from the purchase order to the sale. Its cost flows into every box, part-case and break it becomes. First-in, first-out cost per box, by location, with barcode scans in and out.',
    points: ['Serial number on every box, purchase to sale', 'Cases, boxes and part-cases', 'Cost per box, first in first out', 'Barcode scan in and out, counts', 'Case labels, serials and Find a box', 'Stock movement log by location'],
  },
  {
    id: 'buying',
    name: 'Buying',
    headline: 'Purchasing and supplier management.',
    body: 'Purchase orders draw on the same data layer as everything else: supplier terms, allocations and last landed cost fill in as you type. Email it as a PDF, receive it against the order and pay the supplier, with partial deliveries and allotments tracked line by line.',
    points: ['PO lines filled from live stock and landed cost', 'PO board from draft to received', 'Fill a PO from a supplier’s message', 'On its way and in transit views', 'Supplier payments and supplier book', 'Supplier-shop weekly tabs (Enterprise)'],
  },
  {
    id: 'selling',
    name: 'Selling',
    headline: 'Order management, from quote to shipment.',
    body: 'Sales orders pull live stock, cost and customer terms from one unified data layer, so margin is visible before the order goes out. One board for wholesale, shop and online orders. Invoices and order PDFs go out from your own email, and drop-ships run end to end.',
    points: ['Order lines pull live stock, cost and margin', 'Sales order board, written to shipped', 'Order and invoice PDFs', 'Customer and ship-to book', 'Drop-ship end to end', 'Stock holds, so two reps never sell the same case'],
  },
  {
    id: 'breaks',
    name: 'Breaks & streams',
    headline: 'Live-commerce profitability, by break.',
    body: 'Set a break up from the real cost of the boxes in it, upload the Whatnot ledger after the show, and see profit per break with fees, giveaways and shipping counted.',
    points: ['Break setup at real cost', 'Whatnot ledger upload (beta)', 'Giveaways and show costs', 'Break planner', 'Crew and host on every show'],
  },
  {
    id: 'shipping',
    name: 'Shipping',
    headline: 'Fulfillment with built-in accuracy checks.',
    body: 'Upload the packing slips and get pick lists per break, packages per buyer and a packing bench that checks the count against a photo before a parcel is sealed.',
    points: ['Packing-slip upload and order checks', 'Pick lists per break', 'Packing bench with photo count check', 'Tracking and returns', 'Pick-to-pack handoffs between people'],
  },
  {
    id: 'money',
    name: 'Money & P&L',
    headline: 'Receivables, payments and accounting sync.',
    body: 'Record wire, ACH, check and cash payments with no fees, chase what is overdue, sync to QuickBooks and close the month with a P&L by channel.',
    points: ['Wire, ACH, check and cash, fee-free', 'Terms, overdue list and reminders', 'QuickBooks invoices, payments, credit memos', 'Consignment tracking', 'P&L by channel and month close'],
  },
  {
    id: 'team',
    name: 'Team',
    headline: 'Roles, accountability and labor.',
    body: 'Roles keep money screens away from staff. Schedules, a time clock and payroll sign-off keep the floor running, and per-rep reports show who sold what.',
    points: ['Roles and permissions', 'Schedule with nightly phone alerts', 'Time clock and payroll sign-off', 'Sales and margin by rep', 'Who-did-what history'],
  },
  {
    id: 'admin',
    name: 'Admin',
    headline: 'Security, backups and data ownership.',
    body: 'Each business gets its own workspace on web and phone, nightly backups and a full spreadsheet export whenever you want it.',
    points: ['Own workspace on web and phone', 'Nightly backups, kept 30 days', 'Full data export at any time', 'Built-in manual and change log', 'Phone sign-in approval'],
  },
];
