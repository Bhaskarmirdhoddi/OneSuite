import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import {
  CalendarDays, Check, CircleCheck, ClipboardList, Inbox, KeyRound, Laptop,
  Layers, LockKeyhole, PackageCheck, RotateCcw, Route, Search, ShieldCheck, Wrench,
} from 'lucide-react'
import { PlatformIcon } from './PlatformIcon.jsx'

const stepIcons = {
  calendar: CalendarDays, check: CircleCheck, clipboard: ClipboardList,
  inbox: Inbox, key: KeyRound, laptop: Laptop, layers: Layers, lock: LockKeyhole,
  package: PackageCheck, refresh: RotateCcw, route: Route, search: Search,
  shield: ShieldCheck, wrench: Wrench,
}

function connectionPath(from, to, frame) {
  const middleX = rect => rect.left + rect.width / 2 - frame.left
  const middleY = rect => rect.top + rect.height / 2 - frame.top
  if (from.right <= to.left + 1 && Math.abs(middleY(from) - middleY(to)) < 2) {
    return `M ${from.right - frame.left} ${middleY(from)} H ${to.left - frame.left}`
  }

  const startX = middleX(from)
  const endX = middleX(to)
  const startY = from.bottom - frame.top
  const endY = to.top - frame.top
  if (Math.abs(startX - endX) < 1) return `M ${startX} ${startY} V ${endY}`

  const turnY = (startY + endY) / 2
  const radius = Math.min(10, (endY - startY) / 2, Math.abs(endX - startX) / 2)
  const bendX = Math.sign(endX - startX) * radius
  return `M ${startX} ${startY} V ${turnY - radius} Q ${startX} ${turnY} ${startX + bendX} ${turnY} H ${endX - bendX} Q ${endX} ${turnY} ${endX} ${turnY + radius} V ${endY}`
}

function useConnectionGeometry(route) {
  const [geometry, setGeometry] = useState(null)

  useLayoutEffect(() => {
    const lane = route.current
    const nodes = [...lane.querySelectorAll('[data-workflow-node]')]

    function measure() {
      const frame = lane.getBoundingClientRect()
      if (!frame.width || !frame.height) return
      const rects = nodes.map(node => node.getBoundingClientRect())
      const paths = rects.slice(1).map((rect, index) => connectionPath(rects[index], rect, frame))
      const viewBox = `0 0 ${frame.width} ${frame.height}`
      setGeometry(previous => {
        if (previous?.viewBox === viewBox && paths.every((path, index) => path === previous.paths[index])) return previous
        return { paths, viewBox }
      })
    }

    measure()
    if (!('ResizeObserver' in window)) {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(lane)
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [route])

  return geometry
}

function useWorkflowVisibility(route) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      const frame = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(frame)
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.08)
    }, { threshold: 0.08 })
    observer.observe(route.current)
    return () => observer.disconnect()
  }, [route])
  return visible
}

function WorkflowIndicator({ path, hold, draw }) {
  const motion = useRef(null)
  useEffect(() => {
    motion.current?.beginElementAt(hold / 1000)
  }, [hold])

  return (
    <circle className="workflow-connections__marker" r="4">
      <animateMotion ref={motion} path={path} begin="indefinite" dur={`${draw}ms`} fill="freeze" />
    </circle>
  )
}

function WorkflowConnections({ geometry, stage, hold, draw, playing }) {
  if (!geometry) return null
  return (
    <svg className="workflow-connections" viewBox={geometry.viewBox} aria-hidden="true" focusable="false">
      {geometry.paths.map((path, index) => {
        const state = index < stage ? 'complete' : index === stage && playing ? 'active' : 'pending'
        return (
          <g key={index} data-connection={state}>
            <path className="workflow-connections__track" d={path} />
            <path className="workflow-connections__fill" d={path} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            {state === 'active' && <WorkflowIndicator path={path} hold={hold} draw={draw} />}
          </g>
        )
      })}
    </svg>
  )
}

function WorkflowStep({ step, number, state }) {
  const Icon = stepIcons[step.icon]
  const status = state === 'complete' ? step.status : state === 'active' ? 'In progress' : 'Pending'
  return (
    <li className="card workflow-step" data-workflow-node="" data-state={state}>
      <div className="workflow-step__top">
        <span className="icon-tile tone-violet"><Icon aria-hidden="true" /></span>
        <span className="step-number" aria-hidden="true">{number}</span>
      </div>
      <p className="workflow-step__team">{step.team}</p>
      <h4 className="workflow-step__title">{step.title}</h4>
      <p className="text-small">{step.detail}</p>
      <span className="workflow-status">{status}</span>
    </li>
  )
}

const completionHoldSeconds = 1.8

const onboardingLanes = [
  { x: 112, y: 48, labelX: 185, labelY: 112, path: 'M112 48 V84 Q112 112 140 112 H249 Q271 112 271 134 V186', tone: 'violet' },
  { x: 50, y: 137, labelX: 157, labelY: 167, path: 'M50 137 H127 Q148 137 152 152 Q157 190 185 190 H280', tone: 'blue' },
  { x: 46, y: 239, labelX: 157, labelY: 216, path: 'M46 239 H115 Q143 239 151 223 Q162 199 185 199 H280', tone: 'mint' },
  { x: 108, y: 324, labelX: 190, labelY: 261, path: 'M108 324 V289 Q108 261 138 261 H245 Q271 261 271 236 V186', tone: 'ink' },
]

function networkPosition(x, y) {
  return { insetInlineStart: `${x / 5.6}%`, insetBlockStart: `${y / 3.72}%` }
}

function NetworkTrace({ path, outgoing = false }) {
  const mask = useId()
  return (
    <g className={outgoing ? 'workflow-network__outgoing' : undefined}
      transform={outgoing ? 'translate(560 0) scale(-1 1)' : undefined}>
      <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="372">
        <path className="workflow-network__reveal" d={path} pathLength="1" />
      </mask>
      <path className="workflow-network__track" d={path} />
      <path className="workflow-network__signal" d={path} mask={`url(#${mask})`} />
    </g>
  )
}

function OnboardingNetwork({ scenario, paused, reducedMotion }) {
  const diagram = useRef(null)
  const visible = useWorkflowVisibility(diagram)
  const description = scenario.steps.map(({ team, title, status }) => `${team}: ${title}. ${status}.`).join(' ')

  return (
    <div className="workflow-example workflow-example--network stack" aria-hidden={paused || undefined}>
      <div className="workflow-canvas workflow-canvas--network">
        <div className="workflow-network" ref={diagram} data-playing={visible && !paused && !reducedMotion}
          role="img" aria-label={`${scenario.request}. ${description} ${scenario.outcome}.`}>
          <svg className="workflow-network__paths" viewBox="0 0 560 372" aria-hidden="true" focusable="false">
            {onboardingLanes.map(({ path, tone }, index) => (
              <g key={path} className={`workflow-network__lane workflow-network__lane--${tone}`}
                style={{ '--network-lane': index }}>
                <NetworkTrace path={path} />
                <NetworkTrace path={path} outgoing />
              </g>
            ))}
          </svg>
          <div className="workflow-network__hub" aria-hidden="true"><img src="/onesuite.svg" width="72" height="72" alt="" /></div>
          {onboardingLanes.map(({ x, y, labelX, labelY, tone }, index) => {
            const step = scenario.steps[index]
            const Icon = stepIcons[step.icon]
            return (
              <div key={step.title} className={`workflow-network__lane workflow-network__lane--${tone}`} aria-hidden="true">
                <span className="workflow-network__node" style={networkPosition(x, y)}><Icon /></span>
                <span className="workflow-network__tag" style={networkPosition(labelX, labelY)}>{step.team}</span>
                <span className="workflow-network__tag workflow-network__tag--outcome" style={networkPosition(560 - labelX, labelY)}>{step.status}</span>
                <span className="workflow-network__node workflow-network__node--outcome" style={networkPosition(560 - x, y)}><CircleCheck /></span>
              </div>
            )
          })}
        </div>
      </div>
      <div className="workflow-example__intro stack">
        <h3>{scenario.headline}</h3>
        <p>{scenario.summary}</p>
      </div>
    </div>
  )
}

export function WorkflowDiagram({ network, ...props }) {
  return network ? <OnboardingNetwork {...props} /> : <SequentialWorkflow {...props} />
}

function SequentialWorkflow({ scenario, paused, reducedMotion, run, switchMs }) {
  const route = useRef(null)
  const geometry = useConnectionGeometry(route)
  const visible = useWorkflowVisibility(route)
  const [playback, setPlayback] = useState({ run, stage: 0 })
  const lastStage = scenario.steps.length + 1
  const stage = reducedMotion ? lastStage : playback.run === run ? playback.stage : 0
  const complete = stage >= lastStage
  const canAdvance = visible && Boolean(geometry) && !paused && !reducedMotion
  const playing = canAdvance && !complete
  const beat = 4800 / lastStage
  const draw = Math.round(beat * 0.76)
  const hold = Math.round(beat - draw)
  const nodeState = index => index < stage ? 'complete' : index === stage && playing ? 'active' : 'pending'

  useEffect(() => {
    if (!canAdvance) return
    const delay = complete ? completionHoldSeconds : beat / 1000
    const timer = gsap.delayedCall(delay, () => setPlayback({ run, stage: complete ? 0 : stage + 1 }))
    return () => timer.kill()
  }, [beat, canAdvance, complete, run, stage])

  return (
    <div className="workflow-example stack" data-switching={paused} aria-hidden={paused || undefined}
      style={{ '--workflow-switch-time': `${switchMs}ms`, '--workflow-draw-time': `${draw}ms`, '--workflow-hold-time': `${hold}ms` }}>
      <div className="workflow-example__intro stack">
        <span className="eyebrow">Example workflow</span>
        <h3>{scenario.headline}</h3>
        <p>{scenario.summary}</p>
      </div>
      <div className="workflow-canvas">
        <div ref={route} className="workflow-route" style={{ '--workflow-step-count': scenario.steps.length }}>
          <WorkflowConnections geometry={geometry} stage={stage} hold={hold} draw={draw} playing={playing} />
          <div className="workflow-request" data-workflow-node="" data-state={nodeState(0)}>
            <span className="icon-tile tone-violet"><PlatformIcon name={scenario.icon} /></span>
            <strong>{scenario.request}</strong>
            <span className="workflow-status">Received</span>
          </div>
          <ol className="workflow-steps plain-list">
            {scenario.steps.map((step, index) => <WorkflowStep key={step.title} step={step} number={index + 1} state={nodeState(index + 1)} />)}
          </ol>
          <div className="workflow-outcome" data-workflow-node="" data-state={complete ? 'complete' : 'pending'}>
            <Check aria-hidden="true" /><strong>{scenario.outcome}</strong>
          </div>
        </div>
        <div className="workflow-progress" data-complete={complete}>
          {complete && <p>Workflow complete</p>}
          <progress max={lastStage} value={stage} aria-label="Example workflow progress" />
        </div>
      </div>
    </div>
  )
}
