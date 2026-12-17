import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react'
import { SectionHeading, Panel, Tabs } from './HomeInteractive.jsx'
import { Status } from './HomeIntro.jsx'
import { PlatformIcon } from './PlatformIcon.jsx'
import ServiceWorkspace, { RequestStatus, ServiceWindow, WorkspacePreview } from './ServiceWorkspace.jsx'
import { accessBenefits, departments, locations, permissionRoles, questions, requests, workflow, workspaceBenefits } from './serviceManagementData.js'
import '../styles/service-management.css'

const highlights = [
  ['inbox', 'Shared service workspace'], ['people', 'Clear request ownership'],
  ['flow', 'Cross-team visibility'], ['shield', 'Controlled access'],
]

const workflowStages = workflow.steps.map((step, index) => ({
  ...step,
  name: ['Request', 'Assign', 'Resolve', 'Confirm'][index],
  icon: ['inbox', 'flow', 'settings', 'check'][index],
}))

function ServiceHero() {
  return (
    <>
      <section className="service-hero" aria-labelledby="service-title">
        <div className="service-hero-backdrop" aria-hidden="true" />
        <div className="container">
          <div className="service-hero-copy stack">
            <p className="eyebrow service-pill" data-hero-copy><PlatformIcon name="inbox" /> One place for workplace support</p>
            <h1 id="service-title" data-hero-copy>Connect your teams.<br />{' '}Keep requests moving.</h1>
            <p className="measure" data-hero-copy>Bring IT, HR, and Operations requests into a shared service workspace. Track ownership, activity, and progress while keeping the records and access controls each team needs.</p>
            <div className="cluster service-actions" data-hero-copy>
              <a className="button" href="#service-workspace">Explore the workspace <ArrowDownRight /></a>
              <a className="button button--secondary" href="#service-workflow"><PlatformIcon name="play" /> Take a quick tour</a>
            </div>
          </div>
          <div className="service-hero-stage">
            <div data-hero-board><WorkspacePreview /></div>
            <div className="card service-float service-float--request" data-hero-float aria-hidden="true">
              <span className="icon-tile tone-violet"><PlatformIcon name="inbox" /></span>
              <div><small>{requests[4].id} · New request</small><strong>{requests[4].title}</strong></div>
            </div>
            <div className="card service-float service-float--owner" data-hero-float aria-hidden="true">
              <span className="icon-tile tone-blue"><PlatformIcon name="people" /></span>
              <div><small>Assigned to</small><strong>{requests[0].owner}</strong></div>
            </div>
            <div className="card service-float service-float--check" data-hero-float aria-hidden="true">
              <span className="icon-tile tone-mint"><PlatformIcon name="check" /></span>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <ul className="plain-list service-highlights" aria-label="Service Management highlights">
          {highlights.map(([icon, label]) => <li key={label}><PlatformIcon name={icon} />{label}</li>)}
        </ul>
      </div>
    </>
  )
}

function ServiceDepartments() {
  return (
    <section className="section" aria-labelledby="service-departments-title">
      <div className="container section-stack">
        <SectionHeading id="service-departments-title" title="Support every department. Respect how each team works." />
        <div className="grid service-card-grid" data-motion-grid>
          {departments.map(({ name, icon, tone, title, description }) => (
            <article className="card card--interactive stack service-feature-card" key={name}>
              <span className={`icon-tile tone-${tone}`}><PlatformIcon name={icon} /></span>
              <p className="eyebrow">{name}</p>
              <h3 className="text-h4">{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BenefitCards({ items }) {
  return (
    <div className="grid service-card-grid" data-motion-grid>
      {items.map(([icon, title, description, action, href]) => (
        <article className="card card--interactive stack service-feature-card" key={title}>
          <span className="icon-tile"><PlatformIcon name={icon} /></span>
          <h3 className="text-h5">{title}</h3>
          <p className="text-small">{description}</p>
          <a className="service-link" href={href}>{action} <ArrowRight /></a>
        </article>
      ))}
    </div>
  )
}

function RequestWorkspace() {
  const dialog = useRef(null)
  const [request, setRequest] = useState(null)

  return (
    <section className="section" id="service-workspace" aria-labelledby="service-workspace-title">
      <div className="container">
        <div className="section-stack service-band service-band--workspace">
          <SectionHeading id="service-workspace-title" title="Give support teams the context to act." label="Request workspace">
            Explore requests, ownership, and activity across the service workspace.
          </SectionHeading>
          <ServiceWorkspace dialog={dialog} setRequest={setRequest} />
          <BenefitCards items={workspaceBenefits} />
        </div>
      </div>
      <dialog className="card service-dialog" aria-labelledby="service-record-title" ref={dialog}>
        <div className="stack">
          <header className="service-dialog-header">
            <h3 id="service-record-title" className="text-h4">{request?.title || 'Request details'}</h3>
            <form method="dialog"><button type="submit" className="service-close" aria-label="Close request details"><PlatformIcon name="close" /></button></form>
          </header>
          {request && (
            <>
              <p className="text-small">{request.id} · Sample request</p>
              <dl className="service-record-details">
                <div><dt>Status</dt><dd><RequestStatus request={request} /></dd></div>
                <div><dt>Priority</dt><dd>{request.priority}</dd></div>
                <div><dt>Department</dt><dd>{request.team}</dd></div>
                <div><dt>Owner</dt><dd>{request.owner}</dd></div>
                <div><dt>Location</dt><dd>{request.location}</dd></div>
                <div><dt>Recent activity</dt><dd>{request.activity}</dd></div>
              </dl>
            </>
          )}
        </div>
      </dialog>
    </section>
  )
}

function WorkflowShowcase() {
  const [active, setActive] = useState(0)
  const step = workflowStages[active]
  return (
    <section className="section service-workflow" id="service-workflow" aria-labelledby="service-workflow-title">
      <div className="container section-stack">
        <SectionHeading id="service-workflow-title" title="Track requests through every handoff." label="Service request workflow">
          {workflow.summary}
        </SectionHeading>
        <div className="service-tab-experience" data-motion-panel>
          <Tabs id="service-stage" label="Service request stages" items={workflowStages} active={active} setActive={setActive} />
          <Panel id="service-stage" active={active}>
            <ServiceWindow title={workflow.request}>
              <div className="service-workflow-grid service-window-content service-switch" key={step.name}>
                <div className="service-stage-copy stack">
                  <p className="eyebrow">Step {active + 1} of {workflowStages.length}</p>
                  <h3 className="text-h4">{step.title}</h3>
                  <p>{step.detail}</p>
                  <dl className="service-record-details">
                    <div><dt>Responsible team</dt><dd>{step.team}</dd></div>
                    <div><dt>Status</dt><dd><Status tone={active >= 2 ? 'mint' : 'violet'}>{step.status}</Status></dd></div>
                  </dl>
                </div>
                <ol className="plain-list service-timeline" aria-label="Request activity">
                  {workflowStages.map(({ name, team, status, icon }, index) => (
                    <li key={name} data-stage={index === active ? 'current' : index < active ? 'done' : 'next'} aria-current={index === active ? 'step' : undefined}>
                      <span className="icon-tile"><PlatformIcon name={index < active ? 'check' : icon} /></span>
                      <div><strong>{name}</strong><small>{team}</small></div>
                      <span>{index <= active ? status : 'Upcoming'}</span>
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

function LocationManagement() {
  const [active, setActive] = useState(0)
  const location = locations[active].name
  const entries = requests.filter(request => request.location === location)
  return (
    <section className="section" id="service-locations" aria-labelledby="service-locations-title">
      <div className="container">
        <div className="service-band service-band--locations service-split" data-motion-panel>
          <div className="stack">
            <SectionHeading id="service-locations-title" title="Every location. A clear plan of action." label="Workplace operations" align="left">
              Coordinate service requests across your locations and see who owns the work at each site.
            </SectionHeading>
            <ul className="plain-list service-checklist">
              {['See assigned requests by location', 'Identify the team responsible', 'Follow status and recent activity'].map(text => <li key={text}><PlatformIcon name="check" />{text}</li>)}
            </ul>
          </div>
          <ServiceWindow title="Work across your locations">
            <div className="service-window-content service-tab-experience">
              <Tabs id="service-location" label="Workplace locations" items={locations} active={active} setActive={setActive} />
              <Panel id="service-location" active={active}>
                <div className="service-switch stack" key={location}>
                  <div className="service-location-title">
                    <span className="icon-tile tone-blue"><MapPin aria-hidden="true" /></span>
                    <div><h3 className="text-h5">{location}</h3><p className="text-small">{entries.length} {entries.length === 1 ? 'request' : 'requests'}</p></div>
                  </div>
                  <ul className="plain-list service-location-requests">
                    {entries.map(request => (
                      <li key={request.id}>
                        <div><strong>{request.title}</strong><small>{request.owner} · {request.activity}</small></div>
                        <RequestStatus request={request} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Panel>
            </div>
          </ServiceWindow>
        </div>
      </div>
    </section>
  )
}

function AccessManagement() {
  const [active, setActive] = useState(0)
  const role = permissionRoles[active]
  return (
    <section className="section" id="service-access" aria-labelledby="service-access-title">
      <div className="container section-stack">
        <div className="service-band service-band--access service-split">
          <div className="stack">
            <SectionHeading id="service-access-title" title="Match responsibilities with the right access." label="Workspace permissions" align="left">
              Employees need roles, agents need context, and administrators need control of access. Define responsibilities clearly to support effective management.
            </SectionHeading>
          </div>
          <div className="service-tab-experience" data-motion-panel>
            <Tabs id="service-role" label="Permission roles" items={permissionRoles} active={active} setActive={setActive} />
            <Panel id="service-role" active={active}>
              <ServiceWindow title="Role permissions">
                <div className="service-window-content stack service-switch" key={role.name}>
                  <div className="service-location-title">
                    <span className="icon-tile"><PlatformIcon name={role.icon} /></span>
                    <div><p className="text-small">Workspace role</p><h3 className="text-h5">{role.name}</h3></div>
                  </div>
                  <dl className="service-record-details">
                    <div><dt>Workspace access</dt><dd>{role.records}</dd></div>
                    <div><dt>Permission</dt><dd>{role.scope}</dd></div>
                  </dl>
                </div>
              </ServiceWindow>
            </Panel>
          </div>
        </div>
        <BenefitCards items={accessBenefits} />
      </div>
    </section>
  )
}

function ServiceFAQ() {
  return (
    <section className="section" aria-labelledby="service-faq-title">
      <div className="container service-split service-faq">
        <SectionHeading id="service-faq-title" title="A few things you might be wondering." label="Frequently asked questions" align="left" />
        <div data-motion-grid>
          {questions.map(([question, answer]) => (
            <details className="service-question" key={question}>
              <summary>{question}<PlatformIcon name="plus" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCTA() {
  return (
    <section className="section" id="service-tour" aria-labelledby="service-tour-title" data-motion-cta>
      <div className="container">
        <div className="service-band service-band--cta">
          <SectionHeading id="service-tour-title" title="Set up service delivery around your teams.">
            Choose your help desk, organize the teams who support it, and give everyone a clear way to work.
          </SectionHeading>
          <a className="button" href="#service-workflow">Take the workspace tour <ArrowRight /></a>
          <div className="service-cta-preview" aria-hidden="true" data-motion-panel><WorkspacePreview compact /></div>
        </div>
      </div>
    </section>
  )
}

export default function ServiceManagementPage() {
  useEffect(() => {
    const title = document.title
    const description = document.querySelector('meta[name="description"]')
    const originalDescription = description?.content
    document.title = 'Service Management | OneSuite'
    if (description) description.content = 'Connect IT, HR, and Operations in one service workspace and track requests, ownership, and activity through every handoff.'
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    return () => {
      document.title = title
      if (description) description.content = originalDescription
    }
  }, [])

  return (
    <main className="service-management" id="main-content" tabIndex={-1}>
      <ServiceHero />
      <section className="section service-intro" aria-label="Workplace support">
        <div className="container" data-motion-panel>
          <p>Whether you’re supporting IT, HR, or Operations, give every team the <em>context, visibility, and tools</em> needed to keep workplace requests moving.</p>
        </div>
      </section>
      <ServiceDepartments />
      <RequestWorkspace />
      <WorkflowShowcase />
      <LocationManagement />
      <AccessManagement />
      <ServiceFAQ />
      <ServiceCTA />
    </main>
  )
}
