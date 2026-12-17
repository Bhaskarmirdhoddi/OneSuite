import { Brand, PlatformIcon } from './PlatformIcon.jsx'

const board = [
  { name: 'Intake', tone: 'blue', cards: [
    ['Software access', 'License Management', 'layers'],
    ['Account sign-in help', 'IT Services', 'inbox'],
  ] },
  { name: 'In progress', tone: 'violet', cards: [
    ['New starter setup', 'People Ops · IT Services', 'people'],
    ['Design tool approval', 'Application owner', 'flow'],
  ] },
  { name: 'Ready', tone: 'mint', cards: [
    ['Laptop replacement', 'Asset Management', 'device'],
    ['Access restored', 'Service Management', 'shield'],
  ] },
]

export function Status({ children, tone = 'violet' }) {
  return <span className={`status tone-${tone}`}>{children}</span>
}

function HeroDashboard() {
  return (
    <figure className="hero-dashboard" aria-label="Illustrative OneSuite operations workspace" data-hero-board>
      <div className="hero-dashboard__window">
        <div className="workspace-toolbar">
          <Brand />
          <span className="workspace-path"><strong>Operations</strong><span aria-hidden="true">/</span> Requests</span>
          <span className="workspace-toolbar__user"><PlatformIcon name="search" /><span className="avatar">JD</span></span>
        </div>
        <div className="workspace-content">
          <div className="workspace-title">
            <h2 className="text-h4">Operations board</h2>
            <span className="workspace-demo">Sample workspace</span>
          </div>
          <div className="workspace-board">
            {board.map(({ name, tone, cards }) => (
              <div className={`workspace-lane tone-${tone}`} key={name}>
                <h3>{name}</h3>
                <ul className="plain-list">
                  {cards.map(([title, detail, icon]) => (
                    <li className="workspace-task" key={title} data-hero-task>
                      <span className="icon-tile"><PlatformIcon name={icon} /></span>
                      <span><strong>{title}</strong><small>{detail}</small></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-float hero-float--left" data-hero-float>
        <span className="icon-tile tone-violet"><PlatformIcon name="flow" /></span>
        <span><strong>Workflow assigned</strong><small>New starter setup</small></span>
      </div>
      <div className="hero-float hero-float--right" data-hero-float>
        <span className="icon-tile tone-mint"><PlatformIcon name="check" /></span>
        <span><strong>Device ready</strong><small>Asset record updated</small></span>
      </div>
    </figure>
  )
}

export function Hero() {
  return (
    <section className="hero-shell" aria-labelledby="home-title" data-motion-hero>
      <div className="hero-sky" aria-hidden="true" data-hero-sky />
      <div className="container hero-layout">
        <div className="hero-copy" data-hero-scroll-copy>
          <h1 id="home-title" data-hero-copy>One connected platform to simplify and transform <em>enterprise operations.</em></h1>
          <p className="text-lead" data-hero-copy>Bring your enterprise teams, workflows, and operations together through one connected platform.</p>
          <div className="cluster hero-actions" data-hero-copy>
            <a href="#get-started" className="button">Get started</a>
            <a href="#capabilities" className="button button--secondary">Explore capabilities</a>
          </div>
        </div>
        <div className="hero-board-stage" data-hero-scroll-board><HeroDashboard /></div>
      </div>
    </section>
  )
}
