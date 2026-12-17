import { capabilities, scenarios } from './homepageData.js'

export const departments = [
  { name: 'IT', icon: 'device', tone: 'violet', title: 'Help people get back to work.', description: 'Make it easier for employees to raise requests and receive the support they need.' },
  { name: 'HR', icon: 'people', tone: 'blue', title: 'Make space for the human question.', description: 'Give teams the context and flexibility needed to manage workplace requests.' },
  { name: 'Operations', icon: 'grid', tone: 'mint', title: 'Take care of the workplace details.', description: 'Coordinate workplace operations and maintain clear visibility into service activities.' },
]

export const locations = [
  { name: 'Headquarters' },
  { name: 'Regional office' },
  { name: 'Remote' },
]

export const requests = [
  { id: 'SR-1048', title: 'Restore account access', team: 'IT', owner: 'IT Service Desk', status: 'In progress', priority: 'High', location: 'Remote', activity: 'Assigned to the IT Service Desk' },
  { id: 'SR-1047', title: 'Update employee details', team: 'HR', owner: 'People Ops', status: 'In review', priority: 'Normal', location: 'Headquarters', activity: 'Sent to People Ops for review' },
  { id: 'SR-1046', title: 'Prepare a new workspace', team: 'Operations', owner: 'Workplace Services', status: 'Assigned', priority: 'Normal', location: 'Regional office', activity: 'Assigned to Workplace Services' },
  { id: 'SR-1045', title: 'Replace a laptop', team: 'IT', owner: 'IT Service Desk', status: 'Resolved', priority: 'High', location: 'Headquarters', activity: 'Replacement confirmed by the employee' },
  { id: 'SR-1044', title: 'Request a building pass', team: 'Operations', owner: 'Workplace Services', status: 'Received', priority: 'Normal', location: 'Headquarters', activity: 'Building pass request received' },
  { id: 'SR-1043', title: 'Review onboarding tasks', team: 'HR', owner: 'People Ops', status: 'In progress', priority: 'Normal', location: 'Remote', activity: 'People Ops confirmed the onboarding checklist' },
]

export const statusTones = {
  'In progress': 'violet', 'In review': 'amber', Assigned: 'blue', Resolved: 'mint', Received: 'blue',
}

export const workflow = scenarios.find(({ name }) => name === 'Service request')

export const permissionRoles = capabilities.find(({ name }) => name === 'Roles and permissions').entries
  .map(([name, scope], index) => ({
    name, scope, icon: ['settings', 'inbox', 'layers', 'people'][index],
    records: ['Workspace configuration', 'Assigned requests', 'Software requests', 'Own requests'][index],
  }))

export const workspaceBenefits = [
  ['layers', 'The information stays with the need.', 'Keep request details, activity, and related records together as work moves between teams.', 'Review the handoff', '#service-workflow'],
  ['inbox', 'A request can become a case of work.', 'Give the team a record of what was requested, who owns it, and what happens next.', 'Explore request records', '#service-workspace'],
  ['flow', 'Teams give the handoff a clear shape.', 'Make the next owner and action clear when work moves to another team.', 'Follow the workflow', '#service-workflow'],
]

export const accessBenefits = [
  ['layers', 'Organize the records behind the work.', 'Use objects to organize the records and relationships that support each request.', 'Explore workspace configuration', '/#capabilities'],
  ['grid', 'Put the right information first.', 'Configure views and layouts around the information each team needs.', 'Explore team views', '/#capabilities'],
  ['shield', 'Set the right level of access.', 'Set who can view records, manage requests, and approve work across teams.', 'Review permission roles', '#service-access'],
]

export const questions = [
  ['Who can use the service workspace?', 'IT, HR, and Operations can handle employee requests in a shared workspace while keeping the records and access controls each team needs.'],
  ['How does a request reach the right team?', 'The service desk classifies the request, sets its priority, and routes it to the right queue. The specialist records the resolution and the employee confirms the outcome.'],
  ['What information can teams see about a request?', 'Teams can see the status, ownership, priority, and activity for the requests they can access.'],
  ['How does workspace access work?', 'Roles define who can submit and track requests, work assigned queues, review software requests, or manage workspace settings.'],
]
