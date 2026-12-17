export const conversations = [
  {
    name: 'Slack', title: 'Slack · Help Desk',
    question: 'I need access to Salesforce for an hour.',
    answer: 'I can help with that. What is the business reason for the access?',
    detail: 'Temporary access · Approval required', status: 'Open',
  },
  {
    name: 'Microsoft Teams', title: 'Microsoft Teams · IT support',
    question: 'Can you reset my MFA? I got a new phone.',
    answer: 'Your sign-in methods have been reset. You can now set up your new device.',
    detail: 'Resolved in 2 minutes', status: 'Resolved',
  },
]

export const workflowSteps = [
  { name: 'Verify identity', icon: 'shield', title: 'Verify employee identity', description: 'Confirm who is requesting the change before starting the reset.', owner: 'Help Desk Agent' },
  { name: 'Reset sign-in', icon: 'settings', title: 'Reset sign-in methods', description: 'Run the approved action so the employee can register their new device.', owner: 'Identity Operations' },
  { name: 'Confirm in Teams', icon: 'check', title: 'Confirm completion in Teams', description: 'Tell the employee the reset is complete and what to do next.', owner: 'Help Desk Agent' },
]

export const helpDeskFeatures = [
  {
    id: 'knowledge', label: 'Knowledge sources', title: 'Show people where an answer comes from.',
    description: 'Use internal guidance to explain the next step and include its source so employees can check the policy behind the response.',
    icon: 'layers', example: {
      title: 'Knowledge answer', question: 'How do I submit an expense?',
      answer: 'Submit expenses in Ramp within 30 days.', detail: 'Travel & Expense Policy · Page 4', status: 'Answered',
    },
  },
  {
    id: 'request-context', label: 'Request context', title: 'Collect the details needed to resolve a request.',
    description: 'Ask follow-up questions and give the team enough information to act on a device issue, account change, or other request.',
    icon: 'device', example: {
      title: 'Laptop replacement', rows: [['Collect device details', 'Complete'], ['Check warranty and inventory', 'In progress'], ['Create and assign the replacement request', 'Upcoming']],
    },
  },
  {
    id: 'routing', label: 'Request routing', title: 'Assign requests to the right team.',
    description: 'Use request details to suggest a category, priority, and responsible team. Give the person taking over a useful starting point.',
    icon: 'flow', example: {
      title: 'Incoming request · IT-23841', fields: [['Category', 'Access'], ['Priority', 'Normal'], ['Assigned to', 'Identity Operations'], ['Requester', 'Maya Chen']],
    },
  },
  {
    id: 'action-boundaries', label: 'Action boundaries', title: 'Set the rules before the request arrives.',
    description: 'Choose which knowledge and published workflows the agent can use. Require approval for privileged actions and escalate exceptions.',
    icon: 'shield', example: {
      title: 'Agent permissions', fields: [['Workflow access', 'Published workflows only'], ['Access profile', 'Engineering Admin'], ['Approval policy', 'Privileged access'], ['Exceptions', 'Escalate to an approver']],
    },
  },
  {
    id: 'feedback', label: 'Service feedback', title: 'Learn where employees get stuck.',
    description: 'Review recurring questions and escalations to find unclear guidance or missing workflows.',
    icon: 'chart', example: {
      title: 'Help desk insights', metrics: [['Resolved without escalation', '68%'], ['Knowledge gaps identified', '12'], ['Average resolution time', '4 min']],
      chart: [25, 36, 30, 52, 46, 58, 49, 71, 65, 76],
    },
  },
  {
    id: 'outcomes', label: 'Conversation review', title: 'Review support outcomes.',
    description: 'Inspect conversations to see whether the answer helped and whether the handoff gave the next team enough context.',
    icon: 'inbox', example: {
      title: 'Resolution quality', metrics: [['Positive feedback', '94%'], ['Resolved automatically', '51%'], ['Top opportunity', 'Account access']],
      chart: [34, 43, 50, 46, 56, 63, 58, 69, 73, 84],
    },
  },
  {
    id: 'preview-test', label: 'Preview and test', title: 'Test responses before publishing changes.',
    description: 'Run a sample request against draft guidance. Check the response, approval path, and selected workflow before releasing the change.',
    icon: 'check', example: {
      title: 'Test conversation', question: 'I need to reset my password.',
      answer: 'Let’s verify your identity before starting the password reset workflow.',
      detail: 'Expected workflow selected', status: 'Passed',
    },
  },
]
