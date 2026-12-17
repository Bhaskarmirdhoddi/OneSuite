import { Status } from './HomeIntro.jsx'
import { PlatformIcon } from './PlatformIcon.jsx'
import { agreement, expenditure, workspaceModules } from './licenseManagementData.js'

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']

export function LicenseUtilization() {
  const assigned = agreement.purchased - agreement.available

  return (
    <div className="license-utilization" data-motion-chart>
      <div><strong>License utilization</strong><span>{assigned}% assigned</span></div>
      <progress aria-label="Assigned seats" value={assigned} max={agreement.purchased} data-chart-bar />
      <div><span>{assigned} assigned</span><span>{agreement.available} available</span></div>
    </div>
  )
}

export function CommitmentChart() {
  return (
    <div className="license-chart" data-motion-chart>
      <h3 className="text-h5">Monthly expenditure</h3>
      <svg viewBox="0 0 400 140" role="img" aria-label="Illustrative monthly renewal commitments from January to June, with May the highest month.">
        <path className="license-chart-grid" d="M0 24H400 M0 58H400 M0 92H400 M0 126H400" />
        <path className="license-chart-area" d="M10 70 L85 90 L160 42 L235 100 L310 20 L390 75 V126 H10 Z" />
        <path className="license-chart-line" d="M10 70 L85 90 L160 42 L235 100 L310 20 L390 75" pathLength="1" data-chart-line />
      </svg>
      <div className="license-chart-labels" aria-hidden="true">{months.map(month => <span key={month}>{month}</span>)}</div>
    </div>
  )
}

export function ExpenditureBars() {
  const highest = Math.max(...expenditure.map(([, amount]) => amount))

  return (
    <div className="license-expenditure" data-motion-chart>
      {expenditure.map(([name, amount]) => (
        <div key={name}>
          <div><span>{name}</span><strong>{money.format(amount)}</strong></div>
          <progress value={amount} max={highest} aria-label={name} aria-valuetext={money.format(amount)} data-chart-bar />
        </div>
      ))}
    </div>
  )
}

function SampleRows({ module, limit = 2 }) {
  const { records, icon } = workspaceModules[module]

  return <div className="license-sample-rows">
    {records.slice(0, limit).map(([name, description, , value]) => (
      <div className="license-sample-row" key={name}>
        <span className="icon-tile"><PlatformIcon name={icon} /></span>
        <span><strong>{name}</strong><small>{description}</small></span>
        {module === 'Inventory' && <Status tone="blue">{value} open</Status>}
        {module === 'Vendors' && <Status tone="mint">{value}</Status>}
      </div>
    ))}
  </div>
}

export function LicenseIllustration({ kind }) {
  const visuals = {
    inventory: <SampleRows module="Inventory" />,
    allocation: <SampleRows module="Assignments" />,
    vendors: <SampleRows module="Vendors" />,
    capacity: <>
      <div className="license-mini-heading"><span className="icon-tile"><PlatformIcon name="layers" /></span><strong>{agreement.name}</strong></div>
      <LicenseUtilization />
    </>,
    renewals: <div className="license-sample-rows">{workspaceModules.Renewals.records.map(([name, date, cost]) => (
      <div className="license-sample-row license-renewal-row" key={name}>
        <time>{date}</time><strong>{name}</strong><span>{cost}</span>
      </div>
    ))}</div>,
    controls: <>
      <div className="license-mini-heading"><span className="icon-tile"><PlatformIcon name="shield" /></span><strong>Shared platform controls</strong></div>
      <div className="cluster license-control-tags">{['Permissions', 'Policies', 'Configuration'].map(name => <Status key={name}>{name}</Status>)}</div>
    </>,
    spend: <ExpenditureBars />,
  }

  return (
    <div className={`license-illustration license-illustration--${kind}`}>
      <div className="license-illustration-content">{visuals[kind]}</div>
    </div>
  )
}

export function LicenseHierarchy() {
  return (
    <figure className="card license-hierarchy" aria-label="Organizational structure" data-motion-flow>
      <div className="license-node" data-flow-node><PlatformIcon name="flow" /> Enterprise Administration</div>
      <span className="license-hierarchy-stem" data-flow-line aria-hidden="true" />
      <ul className="plain-list license-units" data-flow-node>
        <li className="license-node">Business Unit A</li>
        <li className="license-node">Business Unit B</li>
        <li className="license-node">Business Unit C</li>
      </ul>
      <span className="license-hierarchy-stem" data-flow-line aria-hidden="true" />
      <div className="license-node license-node--controls" data-flow-node>
        <strong>Shared Platform Controls</strong>
        <small>Permissions · Policies · Configuration</small>
      </div>
    </figure>
  )
}

