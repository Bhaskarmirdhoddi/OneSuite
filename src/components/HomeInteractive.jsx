import { useEffect, useState, useSyncExternalStore } from 'react'
import googleLogo from '../assets/integrations/google.webp'
import salesforceLogo from '../assets/integrations/salesforce.webp'
import slackLogo from '../assets/integrations/slack.png'
import teamsLogo from '../assets/integrations/teams.webp'
import workdayLogo from '../assets/integrations/workday.png'
import { Brand, PlatformIcon } from './PlatformIcon.jsx'
import { Status } from './HomeIntro.jsx'
import { capabilities, integrations, scenarios } from './homepageData.js'
import { WorkflowDiagram } from './WorkflowDiagram.jsx'

const workflowSwitchMs = 160
const workflowMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToWorkflowMotion(callback) {
  const query = window.matchMedia(workflowMotionQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function getWorkflowMotionPreference() {
  return window.matchMedia(workflowMotionQuery).matches
}

export function SectionHeading({ label, title, children, id, align = 'center' }) {
  return (
    <div className={`section-heading section-heading--${align} stack`}>
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id}>{title}</h2>
      {children && <p className="measure">{children}</p>}
    </div>
  )
}

export function Tabs({ id, label, items, active, setActive, vertical, scrollable }) {
  function activate(button, index) {
    setActive(index)
    if (scrollable) {
      const tablist = button.parentElement
      const target = button.getBoundingClientRect()
      const frame = tablist.getBoundingClientRect()
      const offset = target.left < frame.left ? target.left - frame.left : Math.max(0, target.right - frame.right)
      if (offset) tablist.scrollBy({ left: offset, behavior: 'instant' })
    }
  }

  function navigate(event, index) {
    const back = vertical ? 'ArrowUp' : 'ArrowLeft'
    const forward = vertical ? 'ArrowDown' : 'ArrowRight'
    const next = {
      [back]: (index + items.length - 1) % items.length,
      [forward]: (index + 1) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const button = event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next]
    button.focus({ preventScroll: scrollable })
    activate(button, next)
  }

  return (
    <div className={`tabs${vertical ? ' tabs--vertical' : ''}${scrollable ? ' tabs--scrollable' : ''}`} role="tablist" aria-label={label} aria-orientation={vertical ? 'vertical' : 'horizontal'}>
      {items.map(({ name, icon, summary }, index) => (
        <button key={name} type="button" role="tab" id={`${id}-tab-${index}`} tabIndex={active === index ? 0 : -1} aria-selected={active === index} aria-controls={`${id}-panel`} onClick={event => activate(event.currentTarget, index)} onKeyDown={event => navigate(event, index)}>
          {icon && <PlatformIcon name={icon} />}<span>{name}</span>
          {vertical && <span className="tab-description" aria-hidden={active !== index}><small>{summary}</small></span>}
        </button>
      ))}
    </div>
  )
}

export function Panel({ id, active, children, className = '', busy }) {
  return <div className={className} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} aria-busy={busy} tabIndex={0}>{children}</div>
}

export function WorkflowSection() {
  const [active, setActive] = useState(0)
  const [displayed, setDisplayed] = useState(0)
  const [run, setRun] = useState(0)
  const reducedMotion = useSyncExternalStore(subscribeToWorkflowMotion, getWorkflowMotionPreference)
  const changing = active !== displayed

  useEffect(() => {
    if (!changing) return
    const timer = window.setTimeout(() => setDisplayed(active), reducedMotion ? 0 : workflowSwitchMs)
    return () => window.clearTimeout(timer)
  }, [active, changing, reducedMotion])

  function selectTab(index) {
    if (index === active) return
    setActive(index)
    if (index === displayed) setRun(value => value + 1)
  }
  return (
    <section id="workflows" className="section surface-soft" aria-labelledby="workflows-title">
      <div className="container section-stack">
        <SectionHeading id="workflows-title" label="Connected workflows" title="When your teams work together, everything moves forward.">
          Follow a request from intake to outcome across people, services, and enterprise resources.
        </SectionHeading>
        <Tabs id="journey" label="Workflow examples" items={scenarios} active={active} setActive={selectTab} scrollable />
        <Panel id="journey" active={active} className="workflow-panel" busy={changing}>
          <WorkflowDiagram
            key={displayed}
            network={displayed === 0}
            scenario={scenarios[displayed]}
            paused={changing}
            reducedMotion={reducedMotion}
            run={run}
            switchMs={workflowSwitchMs}
          />
        </Panel>
      </div>
    </section>
  )
}

export function CapabilitiesSection() {
  const [active, setActive] = useState(0)
  const capability = capabilities[active]
  return (
    <section id="capabilities" className="section" aria-labelledby="capabilities-title">
      <div className="container section-stack">
        <SectionHeading id="capabilities-title" label="Enterprise capabilities" title="Build a workspace around the way your business works.">
          Choose the applications you need, configure your workspace, and expand as your operations evolve.
        </SectionHeading>
        <div className="home-split home-split--capabilities" data-motion-panel>
          <Tabs id="capability" label="Enterprise capabilities" items={capabilities} active={active} setActive={setActive} vertical />
          <Panel id="capability" active={active} className="capability-frame">
            <div className="capability-window card stack" key={capability.name}>
              <div className="capability-window__bar"><Brand /><span>Platform setup</span></div>
              <div className="capability-window__layout">
                <div className="capability-window__rail" aria-hidden="true">
                  {capabilities.map(({ name, icon }) => <span key={name} data-active={name === capability.name}><PlatformIcon name={icon} />{name}</span>)}
                </div>
                <div className="capability-window__body stack">
                  <span className="eyebrow">Sample workspace</span>
                  <h3 className="text-h4">{capability.screen}</h3>
                  <div className="capability-entries">
                    {capability.entries.map(([name, description]) => (
                      <article className="card stack" key={name}><span className="icon-tile tone-violet"><PlatformIcon name={capability.icon} /></span><h4 className="text-h6">{name}</h4><p className="text-small">{description}</p></article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </section>
  )
}

const handoffs = [scenarios[0], scenarios[2], scenarios[3]]

export function HandoffsSection() {
  const [active, setActive] = useState(0)
  const scenario = handoffs[active]
  return (
    <section id="handoffs" className="section surface-soft" aria-labelledby="handoffs-title">
      <div className="container section-stack">
        <SectionHeading id="handoffs-title" label="Team handoffs" title="Keep work moving between teams.">
          Give each request a clear owner and carry the relevant people, equipment, and software records with it.
        </SectionHeading>
        <Tabs id="handoff" label="Team handoff examples" items={handoffs} active={active} setActive={setActive} />
        <Panel id="handoff" active={active} className="handoff-panel">
          <div className="home-split" key={scenario.name}>
            <div className="stack"><h3>{scenario.headline}</h3><p>{scenario.summary}</p><a href="#workflows">Explore connected workflows</a></div>
            <div className="handoff-board" data-motion-flow data-motion-handoff>
              <div className="handoff-board__head"><PlatformIcon name={scenario.icon} /><strong>{scenario.request}</strong><Status>Example</Status></div>
              <ol className="plain-list">
                {scenario.steps.map(({ team, title }, index) => <li key={title} data-flow-node><span className="step-number">{index + 1}</span><span><strong>{team}</strong><small>{title}</small></span><PlatformIcon name="check" /></li>)}
              </ol>
            </div>
          </div>
        </Panel>
      </div>
    </section>
  )
}

const categories = ['All tools', 'Collaboration', 'Productivity', 'People & business']
const integrationLogos = {
  google: googleLogo,
  salesforce: salesforceLogo,
  slack: slackLogo,
  teams: teamsLogo,
  workday: workdayLogo,
}

function IntegrationMark({ mark, position }) {
  const logo = integrationLogos[mark]
  const content = logo ? <img src={logo} alt="" loading="lazy" /> : 'L'

  return (
    <span className={`integration-mark integration-mark--${mark}`} aria-hidden="true" data-orbit-position={position}>
      {mark === 'figma' || mark === 'microsoft' ? (
        <span>{Array.from({ length: mark === 'figma' ? 5 : 4 }, (_, index) => <i key={index} />)}</span>
      ) : content}
    </span>
  )
}

export function IntegrationsSection() {
  const [filter, setFilter] = useState(categories[0])
  const visible = integrations.filter(([, , category]) => filter === categories[0] || filter === category)
  return (
    <section id="integrations" className="section" aria-labelledby="integrations-title">
      <div className="container section-stack">
        <SectionHeading id="integrations-title" title="Your IT stack, working as one.">
          See how tools for requests, people, software, and devices could fit into the same workflow.
        </SectionHeading>
        <div className="integration-orbit" aria-hidden="true">
          <div className="integration-orbit__art" />
          <Brand />
          {integrations.map(([name, mark], index) => <IntegrationMark key={name} mark={mark} position={index + 1} />)}
        </div>
        <div className="integration-toolbar">
          <div className="cluster filters" role="group" aria-label="Filter integration examples">{categories.map(category => (
            <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
          ))}</div>
          <span className="text-small text-muted" role="status">{visible.length} examples</span>
        </div>
        <ul className="grid-four integration-grid plain-list">
          {visible.map(([name, mark, category, description]) => (
            <li key={name} className="card integration-card stack"><IntegrationMark mark={mark} /><h3 className="text-h5">{name}</h3><span className="text-small text-muted">{category}</span><p>{description}</p></li>
          ))}
        </ul>
        <p className="text-small text-muted integration-note">Illustrative integration examples. Connector availability and supported actions are subject to confirmation.</p>
      </div>
    </section>
  )
}
