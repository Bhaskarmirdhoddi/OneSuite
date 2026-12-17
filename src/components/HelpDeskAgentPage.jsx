import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Status } from './HomeIntro.jsx'
import { Panel, SectionHeading, Tabs } from './HomeInteractive.jsx'
import { PlatformIcon } from './PlatformIcon.jsx'
import { ServiceWindow } from './ServiceWorkspace.jsx'
import { conversations, helpDeskFeatures, workflowSteps } from './helpDeskData.js'
import '../styles/service-management.css'
import '../styles/help-desk-agent.css'

function Conversation({ example }) {
  return (
    <div className="helpdesk-conversation">
      <div className="helpdesk-conversation__header">
        <span className="helpdesk-avatar" aria-hidden="true">MC</span>
        <span><strong>Maya Chen</strong><small>{example.name || 'Sample employee conversation'}</small></span>
        <Status tone={example.status === 'Open' ? 'violet' : 'mint'}>{example.status}</Status>
      </div>
      <div className="helpdesk-thread">
        <div className="helpdesk-message helpdesk-message--employee"><strong>Maya Chen</strong><p>{example.question}</p></div>
        <div className="helpdesk-message helpdesk-message--agent">
          <strong><PlatformIcon name="sparkle" /> Help Desk Agent</strong>
          <p>{example.answer}</p>
          <small><PlatformIcon name="layers" />{example.detail}</small>
        </div>
      </div>
    </div>
  )
}

function Insights({ metrics, chart }) {
  return (
    <div className="stack">
      <dl className="helpdesk-metrics">
        {metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="helpdesk-chart" data-motion-chart role="img" aria-label="Illustrative activity trending upward over ten periods">
        <strong>Request activity</strong>
        <div aria-hidden="true">{chart.map((value, index) => <span key={index} style={{ '--bar-height': value + '%' }} data-chart-bar />)}</div>
      </div>
    </div>
  )
}

function ExampleContent({ example }) {
  if (example.question) return <Conversation example={example} />
  if (example.metrics) return <Insights metrics={example.metrics} chart={example.chart} />
  if (example.rows) {
    return (
      <ol className="plain-list helpdesk-example-list">
        {example.rows.map(([label, status], index) => (
          <li key={label}><span className="helpdesk-avatar" aria-hidden="true">{index + 1}</span><strong>{label}</strong><Status tone={index === 0 ? 'mint' : 'violet'}>{status}</Status></li>
        ))}
      </ol>
    )
  }
  return (
    <dl className="service-record-details helpdesk-fields">
      {example.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}

function HelpDeskPreview({ example, icon = 'inbox', hero = false }) {
  return (
    <ServiceWindow title={hero ? 'Help Desk Agent' : example.title}>
      <div className={hero ? 'helpdesk-preview helpdesk-preview--hero' : 'helpdesk-preview'}>
        {hero && (
          <div className="helpdesk-rail" aria-hidden="true">
            <strong>Help desk</strong>
            {[['inbox', 'Inbox'], ['flow', 'Requests'], ['layers', 'Knowledge'], ['chart', 'Insights']].map(([name, label]) => (
              <span key={name}><PlatformIcon name={name} />{label}</span>
            ))}
          </div>
        )}
        <div className="service-window-content">
          {(hero || !example.question) && <p className="service-widget-title helpdesk-preview__title"><PlatformIcon name={icon} />{example.title}</p>}
          <ExampleContent example={example} />
        </div>
      </div>
    </ServiceWindow>
  )
}

function HelpDeskHero() {
  return (
    <>
      <section className="service-hero" aria-labelledby="helpdesk-title">
        <div className="service-hero-backdrop" aria-hidden="true" />
        <div className="container">
          <div className="service-hero-copy stack">
            <p className="eyebrow service-pill" data-hero-copy><PlatformIcon name="sparkle" /> Employee support</p>
            <h1 id="helpdesk-title" data-hero-copy>Help Desk Agent</h1>
            <p className="text-lead helpdesk-hero-lead" data-hero-copy>Help employees get answers and support.</p>
            <p className="measure" data-hero-copy>Give employees answers and approved actions in one conversation. Bring in the right person when a request needs judgment.</p>
            <div className="cluster service-actions" data-hero-copy>
              <a className="button" href="#helpdesk-channels">See it in action <ArrowDownRight /></a>
              <a className="button button--secondary" href="/product/service-management">Explore Service Management <ArrowRight /></a>
            </div>
          </div>
          <div className="service-hero-stage">
            <div data-hero-board><HelpDeskPreview example={conversations[0]} hero /></div>
            <div className="card service-float service-float--request" data-hero-float aria-hidden="true">
              <span className="icon-tile"><PlatformIcon name="inbox" /></span><div><small>New request</small><strong>Salesforce access</strong></div>
            </div>
            <div className="card service-float service-float--owner" data-hero-float aria-hidden="true">
              <span className="icon-tile tone-blue"><PlatformIcon name="shield" /></span><div><small>Next step</small><strong>Approval required</strong></div>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <ul className="plain-list service-highlights" aria-label="Help Desk Agent highlights">
          {[['inbox', 'Slack and Teams'], ['layers', 'Answers with sources'], ['flow', 'Approved actions'], ['people', 'Human handoffs']].map(([icon, label]) => (
            <li key={label}><PlatformIcon name={icon} />{label}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

function HelpDeskChannels() {
  const [active, setActive] = useState(0)
  const example = conversations[active]
  return (
    <section className="section" id="helpdesk-channels" aria-labelledby="helpdesk-channels-title">
      <div className="container">
        <div className="service-band service-band--locations service-split" data-motion-panel>
          <SectionHeading id="helpdesk-channels-title" label="Support channels" title="Provide support where employees ask for help." align="left">
            Let people raise a request through Slack or Microsoft Teams. Capture the context there so they can pick up where they left off.
          </SectionHeading>
          <div className="service-tab-experience">
            <Tabs id="helpdesk-channel" label="Support channels" items={conversations} active={active} setActive={setActive} />
            <Panel id="helpdesk-channel" active={active}><div className="service-switch" key={example.name}><HelpDeskPreview example={example} /></div></Panel>
          </div>
        </div>
      </div>
    </section>
  )
}

function HelpDeskWorkflow() {
  const [active, setActive] = useState(0)
  const step = workflowSteps[active]
  return (
    <section className="section service-workflow" id="helpdesk-workflow" aria-labelledby="helpdesk-workflow-title">
      <div className="container section-stack">
        <SectionHeading id="helpdesk-workflow-title" label="Connected actions" title="Connect answers to approved workflows.">
          Use published workflows to carry out approved tasks and keep the employee informed as each step progresses.
        </SectionHeading>
        <div className="service-tab-experience" data-motion-panel>
          <Tabs id="helpdesk-step" label="Password reset workflow stages" items={workflowSteps} active={active} setActive={setActive} />
          <Panel id="helpdesk-step" active={active}>
            <ServiceWindow title="Password reset workflow">
              <div className="service-workflow-grid service-window-content service-switch" key={step.name}>
                <div className="service-stage-copy stack">
                  <p className="eyebrow">Step {active + 1} of {workflowSteps.length}</p>
                  <h3 className="text-h4">{step.title}</h3>
                  <p>{step.description}</p>
                  <dl className="service-record-details"><div><dt>Responsible team</dt><dd>{step.owner}</dd></div></dl>
                </div>
                <ol className="plain-list service-timeline" aria-label="Workflow progress">
                  {workflowSteps.map(({ name, icon, title }, index) => (
                    <li key={name} aria-current={index === active ? 'step' : undefined} data-stage={index === active ? 'current' : index < active ? 'done' : 'next'}>
                      <span className="icon-tile"><PlatformIcon name={index < active ? 'check' : icon} /></span>
                      <strong>{title}</strong><span>{index < active ? 'Complete' : index === active ? 'In progress' : 'Upcoming'}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </ServiceWindow>
          </Panel>
        </div>
      </div>
    </section>
  )
}

function HelpDeskFeatures() {
  const dialog = useRef(null)
  const [selected, setSelected] = useState(null)

  function inspect(feature, button) {
    setSelected(feature)
    button.focus()
    dialog.current.showModal()
  }

  return (
    <>
      <div className="container section-stack helpdesk-features">
        {helpDeskFeatures.map((feature, index) => (
          <section className={`service-band service-split helpdesk-feature helpdesk-feature--${index % 3}${index % 2 ? ' helpdesk-feature--reverse' : ''}`} key={feature.id} aria-labelledby={`helpdesk-${feature.id}-title`}>
            <div className="stack">
              <SectionHeading id={`helpdesk-${feature.id}-title`} title={feature.title} label={feature.label} align="left">{feature.description}</SectionHeading>
              <button className="helpdesk-example-link" type="button" onClick={event => inspect(feature, event.currentTarget)} aria-label={`View the ${feature.label.toLowerCase()} example`}>View the example <ArrowUpRight /></button>
            </div>
            <div data-motion-panel><HelpDeskPreview example={feature.example} icon={feature.icon} /></div>
          </section>
        ))}
      </div>
      <dialog className="card service-dialog helpdesk-dialog" aria-labelledby="helpdesk-example-title" ref={dialog}>
        <div className="stack">
          <header className="service-dialog-header">
            <h2 id="helpdesk-example-title" className="text-h4">{selected?.label || 'Help desk example'}</h2>
            <form method="dialog"><button type="submit" className="service-close" aria-label="Close example"><PlatformIcon name="close" /></button></form>
          </header>
          {selected && <><p>{selected.description}</p><HelpDeskPreview example={selected.example} icon={selected.icon} /></>}
        </div>
      </dialog>
    </>
  )
}

export default function HelpDeskAgentPage() {
  useEffect(() => {
    const title = document.title
    const description = document.querySelector('meta[name="description"]')
    const originalDescription = description?.content
    document.title = 'Help Desk Agent | OneSuite'
    if (description) description.content = 'Help employees find answers, run approved workflows, and reach the right support team in Slack and Microsoft Teams.'
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    return () => {
      document.title = title
      if (description) description.content = originalDescription
    }
  }, [])

  return (
    <main id="main-content" className="service-management helpdesk-page" tabIndex={-1}>
      <HelpDeskHero />
      <section className="section service-intro" aria-label="How Help Desk Agent works">
        <div className="container" data-motion-panel><p>Connect employee questions to <em>answers and approved workflows.</em></p></div>
      </section>
      <HelpDeskChannels />
      <HelpDeskWorkflow />
      <HelpDeskFeatures />
      <section className="section" aria-labelledby="helpdesk-cta-title" data-motion-cta>
        <div className="container">
          <div className="service-band service-band--cta">
            <SectionHeading id="helpdesk-cta-title" title="Make IT support easier to find.">
              Connect your guidance and workflows to the questions employees ask every day.
            </SectionHeading>
            <a className="button" href="/#get-started">Explore OneSuite <ArrowRight /></a>
            <div className="service-cta-preview" data-motion-panel><HelpDeskPreview example={conversations[1]} /></div>
          </div>
        </div>
      </section>
    </main>
  )
}
