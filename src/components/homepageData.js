export const products = [
  ['Service Management', 'inbox', '/product/service-management', 'Manage requests and service queues.'],
  ['Employee Journeys', 'people', '#workflows', 'Coordinate onboarding and offboarding.'],
  ['License Management', 'layers', '/product/license-management', 'Track software licenses and renewals.'],
  ['Asset Management', 'device', '#assets', 'Follow equipment and ownership.'],
]

export const helpDeskPath = '/product/help-desk-agent'

export const platformProducts = [
  ['Forge', 'flow', '#forge', 'Build workflows and approvals.'],
  ['Help Desk Agent', 'sparkle', helpDeskPath, 'Answer employee questions in Slack and Teams.'],
  ...products,
]

export const scenarios = [
  {
    name: 'Employee onboarding', icon: 'people', headline: 'Give every new employee a seamless start.',
    summary: 'Coordinate account access, equipment, and manager tasks before day one.',
    request: 'New hire onboarding', outcome: 'Employee ready for day one',
    steps: [
      { team: 'People Ops', title: 'Confirm the start date and role', detail: 'Use the hire record to open the onboarding checklist.', icon: 'calendar', status: 'Confirmed' },
      { team: 'IT', title: 'Reserve a laptop and provision access', detail: 'Allocate equipment and set up the employee account.', icon: 'laptop', status: 'Ready' },
      { team: 'License owner', title: 'Review software and assign seats', detail: 'Match the role’s software needs to available licenses.', icon: 'key', status: 'Seats assigned' },
      { team: 'Manager', title: 'Confirm the first-week checklist', detail: 'Review outstanding actions before the employee starts.', icon: 'clipboard', status: 'Day one ready' },
    ],
  },
  {
    name: 'Employee offboarding', icon: 'shield', headline: 'Make every departure a coordinated handoff.',
    summary: 'Keep access, equipment returns, and license recovery tied to one departure plan.',
    request: 'Employee departure', outcome: 'Access and inventory records updated',
    steps: [
      { team: 'People Ops', title: 'Confirm the departure date', detail: 'Open the exit checklist and notify the responsible teams.', icon: 'calendar', status: 'Scheduled' },
      { team: 'Security', title: 'Remove access on schedule', detail: 'Revoke account access at the agreed cut-off.', icon: 'lock', status: 'Access removed' },
      { team: 'IT', title: 'Arrange equipment return', detail: 'Share the return instructions and confirm receipt.', icon: 'package', status: 'Returned' },
      { team: 'License owner', title: 'Return unused seats to inventory', detail: 'Release software seats linked to the departing employee.', icon: 'layers', status: 'Seats released' },
      { team: 'People Ops', title: 'Close the departure record', detail: 'Review the access and inventory updates before closing.', icon: 'clipboard', status: 'Record closed' },
    ],
  },
  {
    name: 'Software request', icon: 'layers', headline: 'Give software requests a clear path to approval.',
    summary: 'Check available seats before routing the request to the application owner.',
    request: 'New software license', outcome: 'Employee notified and seat assigned',
    steps: [
      { team: 'Employee', title: 'Submit the software request', detail: 'Provide the tool name and what it’s needed for.', icon: 'inbox', status: 'Submitted' },
      { team: 'License owner', title: 'Check available seats', detail: 'Verify that an existing license can be assigned.', icon: 'layers', status: 'Seat verified' },
      { team: 'Approver', title: 'Review the request', detail: 'Confirm the business need and approve the assignment.', icon: 'shield', status: 'Approved' },
      { team: 'IT', title: 'Assign the license and update the record', detail: 'Grant access and notify the employee that it’s ready.', icon: 'key', status: 'Assigned' },
    ],
  },
  {
    name: 'Device replacement', icon: 'device', headline: 'Keep the next device handoff on track.',
    summary: 'Connect the service request, available inventory, and the employee’s asset record.',
    request: 'Laptop replacement', outcome: 'Replacement linked to the employee',
    steps: [
      { team: 'Service desk', title: 'Review the device issue', detail: 'Check the service history and confirm a replacement is needed.', icon: 'search', status: 'Reviewed' },
      { team: 'IT', title: 'Select available equipment', detail: 'Reserve a suitable device from available inventory.', icon: 'laptop', status: 'Reserved' },
      { team: 'Employee', title: 'Confirm delivery and return', detail: 'Acknowledge the new device and arrange the old device’s return.', icon: 'package', status: 'Handoff confirmed' },
      { team: 'Asset owner', title: 'Update the inventory record', detail: 'Link the replacement device and record the return.', icon: 'refresh', status: 'Inventory updated' },
    ],
  },
  {
    name: 'Service request', icon: 'inbox', headline: 'Route internal requests with the right context.',
    summary: 'Give each request an owner and keep the employee informed at every stage.',
    request: 'Internal support request', outcome: 'Request resolved and history recorded',
    steps: [
      { team: 'Employee', title: 'Send a request from the workspace', detail: 'Describe the issue and attach the information needed to help.', icon: 'inbox', status: 'Received' },
      { team: 'Service desk', title: 'Classify and assign the request', detail: 'Set the priority and route the ticket to the right queue.', icon: 'route', status: 'Routed' },
      { team: 'Specialist', title: 'Resolve the issue', detail: 'Record the fix and send a resolution summary to the employee.', icon: 'wrench', status: 'Resolved' },
      { team: 'Employee', title: 'Confirm the outcome', detail: 'Verify the issue is fixed and close the request.', icon: 'check', status: 'Verified' },
    ],
  },
]

export const capabilities = [
  { name: 'Modular applications', icon: 'grid', summary: 'Start with one application or give teams a connected workspace for their day-to-day operations.', screen: 'Applications', entries: [['Service Management', 'Manage requests and service queues'], ['Employee Journeys', 'Coordinate employee transitions'], ['License Management', 'Track licenses and renewals'], ['Asset Management', 'Follow devices and ownership']] },
  { name: 'Customizable workspace', icon: 'settings', summary: 'Configure objects, views, and layouts around the information each team needs.', screen: 'Workspace configuration', entries: [['Request fields', 'Capture the context teams need'], ['Object manager', 'Organize records and relationships'], ['Page layouts', 'Configure the employee workspace'], ['Team views', 'Surface the right fields for each team']] },
  { name: 'Workflow automation', icon: 'flow', summary: 'Build reusable workflows with Forge, including assignment rules and approvals.', screen: 'Workflow library', entries: [['New hire setup', 'Coordinate accounts, software, and hardware'], ['License approval', 'Review capacity before assignment'], ['Asset replacement', 'Move a device through its handoff'], ['Service routing', 'Assign requests to the right team']] },
  { name: 'Roles and permissions', icon: 'shield', summary: 'Set who can view records, manage requests, and approve work across teams.', screen: 'Role permissions', entries: [['Workspace admin', 'Manage workspace settings'], ['Service agent', 'Work assigned queues'], ['Application owner', 'Review software requests'], ['Employee', 'Submit and track requests']] },
]

export const integrations = [
  ['Slack', 'slack', 'Collaboration', 'Keep support conversations close to where your team works.'],
  ['Microsoft Teams', 'teams', 'Collaboration', 'Bring employee requests and team conversations together.'],
  ['Google Workspace', 'google', 'Productivity', 'Bring employee and account records into shared workflows.'],
  ['Microsoft 365', 'microsoft', 'Productivity', 'Include software subscriptions in license reviews.'],
  ['Workday', 'workday', 'People & business', 'Use employee changes to inform onboarding and offboarding.'],
  ['Salesforce', 'salesforce', 'People & business', 'Connect software requests with license assignments.'],
  ['Figma', 'figma', 'Productivity', 'See design-tool licenses in context when teams request software.'],
  ['Linear', 'linear', 'Collaboration', 'Explore handoffs between IT support and engineering work.'],
]

export const teams = [
  ['IT', 'device', 'Manage support requests with the relevant device and employee information.', '#support'],
  ['Security', 'shield', 'See asset ownership and service history in one place.', '#assets'],
  ['People Ops', 'people', 'Coordinate onboarding and offboarding across HR, IT, and managers.', '#workflows'],
  ['Finance', 'layers', 'Review license capacity before purchases and renewals.', '#insights'],
]
