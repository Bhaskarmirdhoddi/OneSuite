import { useState } from 'react'
import { Brand, PlatformIcon } from './PlatformIcon.jsx'
import { Status } from './HomeIntro.jsx'
import { SectionHeading } from './HomeInteractive.jsx'
import { products, scenarios, teams } from './homepageData.js'

export function ProductStrip() {
  const [paused, setPaused] = useState(false)
  return (
    <nav className="product-strip container" aria-label="OneSuite products">
      <div className="product-strip__head">
        <p>One suite for enterprise operations</p>
        <button type="button" className="marquee-toggle" aria-pressed={paused} aria-label="Pause the product strip" onClick={() => setPaused(value => !value)}>
          <PlatformIcon name={paused ? 'play' : 'pause'} />
        </button>
      </div>
      <div className="product-strip__window" data-paused={paused}>
        <div className="product-strip__track">
          {[0, 1, 2, 3].map(copy => (
            <div key={copy} className="product-strip__group" aria-hidden={copy ? true : undefined}>
              {products.map(([name, icon, href]) => (
                <a key={name} href={href} tabIndex={copy ? -1 : undefined} onMouseDown={copy ? event => event.preventDefault() : undefined}>
                  <PlatformIcon name={icon} />{name}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}

const features = [
  { name: 'Connect teams, services, and systems.', description: 'Bring people, departments, and business processes together in a shared workspace.', icon: 'grid', tone: 'violet', link: '#capabilities' },
  { name: 'Automate repetitive work.', description: 'Route requests, manage approvals, and keep recurring work on a dependable path.', icon: 'flow', tone: 'blue', link: '#forge' },
  { name: 'See what’s available and who owns it.', description: 'Track software licenses, hardware, and service requests through their lifecycle.', icon: 'chart', tone: 'mint', link: '#insights' },
  { name: 'Keep handoffs in context.', description: 'Connect the record and its next owner so teams can move the work forward together.', icon: 'people', tone: 'violet', link: '#handoffs' },
]

function FeatureVisual({ index }) {
  switch (index) {
    case 0:
      return (
        <div className="feature-mock stack" aria-hidden="true">
          <strong className="text-h5">Connected workspace</strong>
          <ul className="feature-apps plain-list">
            {products.map(([name, icon]) => <li key={name}><PlatformIcon name={icon} />{name}</li>)}
          </ul>
        </div>
      )
    case 1:
      return (
        <div className="feature-mock stack" aria-hidden="true">
          <div className="feature-mock__label"><strong className="text-h5">License request</strong><Status>In progress</Status></div>
          <ol className="feature-sequence plain-list">
            {['Request received', 'Owner approval', 'License assigned'].map((row, i) => <li key={row}><span className="step-number">{i + 1}</span><strong>{row}</strong></li>)}
          </ol>
        </div>
      )
    case 2:
      return (
        <div className="feature-mock stack" aria-hidden="true">
          <div className="feature-mock__label"><strong className="text-h5">Resource overview</strong><Status tone="blue">Sample data</Status></div>
          <ul className="feature-resources plain-list">
            {[['Software capacity', 'layers', '74%'], ['Available equipment', 'device', '52%'], ['Open requests', 'inbox', '39%']].map(([label, icon, value]) => (
              <li key={label}><PlatformIcon name={icon} /><strong>{label}</strong><span className="feature-meter" style={{ '--value': value }} /></li>
            ))}
          </ul>
        </div>
      )
    default:
      return (
        <div className="feature-mock feature-handoff stack" aria-hidden="true">
          <div className="feature-mock__label"><strong className="text-h5">New starter setup</strong><Status tone="violet">Assigned</Status></div>
          <ol className="plain-list">
            {[
              ['PO', 'People Ops', 'Start date confirmed', 'violet'],
              ['IT', 'IT Services', 'Laptop reserved', 'blue'],
              ['LO', 'License owner', 'Software approved', 'mint'],
              ['MG', 'Manager', 'Checklist ready', 'violet'],
            ].map(([initials, team, task, tone]) => (
              <li key={team}><span className={`avatar tone-${tone}`}>{initials}</span><span><strong>{team}</strong><small>{task}</small></span><PlatformIcon name="check" /></li>
            ))}
          </ol>
        </div>
      )
  }
}

export function FeatureSection() {
  return (
    <section id="platform" className="section" aria-labelledby="platform-title">
      <div className="container section-stack">
        <SectionHeading id="platform-title" label="The platform" title="Everything you need to build a more efficient enterprise.">
          Connect your operations, simplify everyday work, and take control of the resources that power your business.
        </SectionHeading>
        <div className="feature-grid" data-motion-features>
          {features.map(({ name, description, tone, link }, index) => (
            <a key={name} className={`card card--interactive feature-card tone-${tone}`} href={link}>
              <div className="feature-card__copy stack"><h3 className="text-h4">{name}</h3><p>{description}</p></div>
              <div className="feature-card__art"><FeatureVisual index={index} /></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

const requests = [
  ['layers', 'Request software', 'Design tool license', 'Submitted', 'violet'],
  ['device', 'Get device help', 'Laptop setup', 'Assigned to IT', 'blue'],
  ['inbox', 'Check my request', 'Account access', 'Complete', 'mint'],
]

export function EmployeeSupport() {
  return (
    <section id="support" className="section support-section" aria-labelledby="support-title">
      <div className="container home-split">
        <SectionHeading id="support-title" align="left" label="For employees" title="Employee support that moves work forward.">
          Give people one place to request software, equipment, or help. Connect each request to the right team and record so the next step stays visible.
        </SectionHeading>
        <figure className="support-preview" data-motion-image>
          <div className="support-preview__ticket" aria-hidden="true"><span className="icon-tile tone-violet"><PlatformIcon name="layers" /></span><span><strong>Software request</strong><small>Ready for review</small></span></div>
          <div className="card support-preview__window stack">
            <div className="support-preview__head"><Brand /><Status tone="mint">Self-service</Status></div>
            <div><p className="eyebrow">Example employee workspace</p><h3 className="text-h4">What do you need to do?</h3></div>
            <ul className="stack plain-list">
              {requests.map(([icon, title, detail, status, tone]) => (
                <li key={title}><span className={`icon-tile tone-${tone}`}><PlatformIcon name={icon} /></span><span><strong>{title}</strong><small>{detail}</small></span><Status tone={tone}>{status}</Status></li>
              ))}
            </ul>
          </div>
          <div className="support-preview__notice"><span className="icon-tile tone-mint"><PlatformIcon name="check" /></span><span><strong>Request routed</strong><small>IT Services has the context</small></span></div>
        </figure>
      </div>
    </section>
  )
}

export function AutomationSection() {
  const [complete, setComplete] = useState(false)
  const steps = scenarios[2].steps
  return (
    <section id="forge" className="section" aria-labelledby="forge-title">
      <div className="container home-split home-split--reverse">
        <div className="forge-frame" data-motion-image>
          <div className="card forge-board stack">
            <div className="forge-board__head"><span className="icon-tile tone-violet"><PlatformIcon name="flow" /></span><strong className="text-h5">Forge</strong><span className="text-small text-muted">Workflow builder</span></div>
            <p className="forge-board__prompt">Help me turn a software request into an approved workflow.</p>
            <ol className={`forge-steps plain-list${complete ? ' is-complete' : ''}`} data-motion-flow>
              {steps.map(({ team, title }, index) => <li key={team} style={{ '--index': index }} data-flow-node><span className="step-number">{index + 1}</span><span><strong>{title}</strong><small>{team}</small></span><PlatformIcon name="check" /></li>)}
            </ol>
            <div className="forge-board__footer"><button type="button" className="button button--secondary" onClick={() => setComplete(!complete)}>{complete ? 'Reset example' : 'Run example'}</button><span className="text-small text-muted" role="status">{complete ? 'Example run complete' : 'Sample workflow'}</span></div>
          </div>
        </div>
        <div className="stack section-actions">
          <SectionHeading id="forge-title" align="left" label="Meet Forge" title="Build dependable operations without rebuilding the process every time.">
            Turn the steps your team trusts into workflows you can review and reuse. Keep the right approvals and owners in the flow of work.
          </SectionHeading>
          <a className="button" href="#workflows">Explore workflow examples</a>
        </div>
      </div>
    </section>
  )
}

function LicenseCard() {
  return (
    <article className="card stack analytics-card" data-motion-panel data-motion-chart>
      <div className="analytics-card__title"><span className="icon-tile tone-violet"><PlatformIcon name="layers" /></span><div><h3 className="text-h4">Software license capacity</h3><p className="text-small">See what’s assigned and what’s available.</p></div></div>
      <div className="license-overview">
        <div className="license-ring" role="img" aria-label="75 percent of purchased seats assigned"><span><strong>75%</strong><small>assigned</small></span></div>
        <dl className="analytics-legend"><div><dt>Assigned</dt><dd>90</dd></div><div><dt>Available</dt><dd>30</dd></div><div><dt>Purchased seats</dt><dd>120</dd></div></dl>
      </div>
      {[['Productivity suite', 76, 100], ['PDF editor', 14, 20]].map(([name, used, total]) => (
        <div className="license-line" key={name}><span>{name}</span><small>{used} of {total} assigned</small><progress value={used} max={total} aria-label={name} data-chart-bar /></div>
      ))}
    </article>
  )
}

function AssetsCard() {
  return (
    <article id="assets" className="card stack analytics-card" data-motion-panel data-motion-chart>
      <div className="analytics-card__title"><span className="icon-tile tone-mint"><PlatformIcon name="device" /></span><div><h3 className="text-h4">Equipment availability</h3><p className="text-small">See inventory, owners, and service needs together.</p></div></div>
      <div className="assets-overview"><strong>48</strong><span>assets in the<br />sample inventory</span></div>
      <div className="asset-meter" role="img" aria-label="36 assigned, 9 available, and 3 in service" data-chart-bar><span /><span /><span /></div>
      <ul className="cluster plain-list asset-legend"><li>36 assigned</li><li>9 available</li><li>3 in service</li></ul>
      <ul className="plain-list asset-items">{[['Design laptop', 'Assigned', 'violet'], ['Standard laptop', 'Available', 'mint'], ['Field laptop', 'In service', 'amber']].map(([name, status, tone]) => (
        <li key={name}><PlatformIcon name="device" /><strong>{name}</strong><Status tone={tone}>{status}</Status></li>
      ))}</ul>
    </article>
  )
}

export function AnalyticsSection() {
  return (
    <section id="insights" className="section surface-soft" aria-labelledby="insights-title">
      <div className="container section-stack">
        <SectionHeading id="insights-title" label="Operating visibility" title="Make the next move with the full picture.">
          Check software capacity and equipment availability before the next purchase, repair, or handoff.
        </SectionHeading>
        <div className="grid grid--two"><LicenseCard /><AssetsCard /></div>
        <p className="text-small text-muted integration-note">Illustrative data from a sample workspace.</p>
      </div>
    </section>
  )
}

const improvements = [
  ['inbox', 'Start with the work that needs improvement.', 'Choose a recurring request, license review, or equipment handoff where a shared process would make a difference.', '#platform'],
  ['layers', 'Bring the operational record together.', 'Connect the people, software, and equipment already involved in the work.', '#insights'],
  ['people', 'Make ownership obvious.', 'Map approvals and handoffs so each team can see its next action.', '#handoffs'],
]

export function OperationsSection() {
  return (
    <>
      <section id="teams" className="section" aria-labelledby="teams-title">
        <div className="container section-stack">
          <SectionHeading id="teams-title" label="For your team" title="One operational view. Every team stays aligned.">
            Give IT, Security, People Ops, and Finance shared records, clear ownership, and the context to act.
          </SectionHeading>
          <div className="grid-four team-grid" data-motion-teams>
            {teams.map(([name, icon, description, href], index) => (
              <a key={name} href={href} className="card card--interactive team-card"><span className={`icon-tile tone-${['violet', 'blue', 'mint', 'amber'][index]}`}><PlatformIcon name={icon} /></span><div className="stack"><h3 className="text-h4">{name}</h3><p>{description}</p></div></a>
            ))}
          </div>
        </div>
      </section>
      <section id="improvements" className="section surface-soft" aria-labelledby="improvements-title">
        <div className="container section-stack">
          <SectionHeading id="improvements-title" label="Start where it matters" title="Improve one operation. Build momentum from there.">
            Adopt OneSuite around the service or process your team needs to improve now, then expand as you connect more work.
          </SectionHeading>
          <ol className="grid grid--three plain-list improvement-grid" data-motion-grid>
            {improvements.map(([icon, name, description, href], index) => (
              <li key={name}><a className="card card--interactive stack improvement-card" href={href}><span className="improvement-card__meta"><span className="icon-tile tone-violet"><PlatformIcon name={icon} /></span><span aria-hidden="true">0{index + 1}</span></span><h3 className="text-h4">{name}</h3><p>{description}</p></a></li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

export function FinalCTA() {
  return (
    <section id="get-started" className="section" aria-labelledby="get-started-title">
      <div className="container">
        <div className="final-cta card section" data-motion-panel data-motion-cta>
          <SectionHeading id="get-started-title" title="Run IT operations with clarity, from request to outcome.">
            Give your teams one shared record for requests, equipment, and software.
          </SectionHeading>
          <a className="button" href="#workflows">Try an example workflow</a>
        </div>
      </div>
    </section>
  )
}
