export const workspaceModules = {
  Inventory: {
    icon: 'layers',
    headings: ['Software', 'Model', 'Purchased', 'Available'],
    records: [
      ['Microsoft 365', 'Subscription', 100, 8],
      ['Adobe Creative Cloud', 'Named user', 30, 6],
      ['Autodesk AutoCAD', 'Subscription', 25, 4],
      ['Figma', 'Named user', 20, 2],
    ],
  },
  Assignments: {
    icon: 'people',
    headings: ['Employee', 'Software', 'Department', 'Status'],
    records: [
      ['Alex Morgan', 'Microsoft 365', 'Engineering', 'Active'],
      ['Sarah Wilson', 'Adobe CC', 'Design', 'Active'],
    ],
  },
  Requests: {
    icon: 'inbox',
    headings: ['Request', 'Software', 'Department', 'Status'],
    records: [
      ['REQ-1021', 'Microsoft 365', 'Engineering', 'Pending'],
      ['REQ-1022', 'Figma', 'Product', 'Approved'],
    ],
  },
  'Purchase orders': {
    icon: 'grid',
    headings: ['Order', 'Vendor', 'Amount', 'Status'],
    records: [
      ['PO-1001', 'Microsoft', '$12,000', 'Received'],
      ['PO-1002', 'Adobe', '$4,800', 'Approved'],
    ],
  },
  Renewals: {
    icon: 'flow',
    headings: ['Software', 'Date', 'Amount', 'Status'],
    records: [
      ['Microsoft 365', 'Dec 15', '$12,000', 'Review'],
      ['Figma', 'Jan 08', '$1,800', 'Scheduled'],
    ],
  },
  Vendors: {
    icon: 'device',
    headings: ['Vendor', 'Category', 'Products', 'Status'],
    records: [
      ['Microsoft', 'Publisher', 4, 'Active'],
      ['Software Partner', 'Reseller', 8, 'Active'],
    ],
  },
}

export const agreement = {
  name: 'Microsoft 365 Enterprise',
  id: 'LM-0042',
  status: 'Active',
  owner: 'Corporate IT',
  purchased: 100,
  available: 8,
}

export const expenditure = [
  ['Engineering', 52800],
  ['Operations', 28400],
  ['Sales', 24600],
  ['Corporate', 19000],
]

export const process = [
  ['Discover Software', 'Identify existing software commitments, vendors, and license records.', 'inventory'],
  ['Assess Utilization', 'Review assigned seats, available capacity, and software usage information.', 'capacity'],
  ['Manage Commitments', 'Coordinate renewals, administration, and financial planning.', 'renewals'],
  ['Optimize Resources', 'Improve visibility into existing software resources and licensing requirements.', 'allocation'],
]

export const features = [
  {
    title: 'Turn Software Commitments into Planned Expenditure',
    description: 'Move beyond reactive purchasing and last-minute renewals. Establish a clear understanding of recurring expenses and upcoming financial obligations to support informed budget planning.',
    action: 'Explore financial insights',
    href: '#insights',
    visual: 'renewals',
  },
  {
    title: 'Bring Consistency to Software Administration',
    description: 'Replace department-specific practices with standardized processes for software acquisition and distribution. Establish clear responsibilities while allowing teams to operate within their defined business requirements.',
    action: 'Explore enterprise capabilities',
    href: '#enterprise',
    visual: 'controls',
  },
  {
    title: 'Get More Value from Existing Software Resources',
    description: 'Make better use of the licenses your organization has already invested in. Identify opportunities for redistribution and evaluate existing capacity before expanding your software portfolio.',
    action: 'Explore the product',
    href: '#experience',
    visual: 'capacity',
  },
]

export const benefits = [
  [
    ['Software inventory visibility', 'Review license records and the capacity available for each application.', 'inventory'],
    ['Vendor management', 'Review software publishers and resellers in the workspace.', 'vendors'],
  ],
  [
    ['License allocation', 'See who has been assigned software across departments.', 'allocation'],
    ['Resource utilization', 'Review assigned and available seats before expanding your software portfolio.', 'capacity'],
  ],
  [
    ['Financial planning', 'See annual expenditure by function and upcoming commitments.', 'spend'],
    ['Renewal coordination', 'Review renewal dates, amounts, and status in one place.', 'renewals'],
  ],
]

export const organization = [
  ['flow', 'Organizational hierarchy', 'Structure workspaces around departments and teams.'],
  ['settings', 'Access and configuration', 'Define permissions, forms, and business rules according to operational requirements.'],
  ['shield', 'Accountability', 'Maintain a traceable record of administrative activities.'],
]

export const tourQuestions = [
  ['What can I explore in the sample workspace?', 'The tour includes Inventory, Assignments, Requests, Purchase orders, Renewals, and Vendors.'],
  ['Where can I see how many seats are available?', 'Open Inventory to compare purchased and available seats for each sample application.'],
  ['How do I find and inspect a record?', 'Use Search records in the current view, then select a record name to open its details.'],
  ['What do the financial figures represent?', 'The annual and upcoming commitments are illustrative reporting data. The dashboard shows how expenditure can be grouped by business function.'],
]

