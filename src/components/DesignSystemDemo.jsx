import '../styles/design-system-demo.css'

const sections = [
  ['typography', 'Typography'],
  ['palette', 'Palette'],
  ['components', 'Components'],
  ['spacing', 'Spacing'],
]

const swatches = [
  ['Primary', '--color-primary'],
  ['Primary hover', '--color-primary-hover'],
  ['Secondary / ink', '--color-secondary'],
  ['Accent', '--color-accent'],
  ['Page / card', '--color-background'],
  ['Alternate surface', '--color-background-alt'],
  ['Body text', '--color-text'],
  ['Muted text', '--color-text-muted'],
  ['Border', '--color-border'],
  ['Surface gradient', '--gradient-surface'],
]

const headings = ['Display heading', 'Section heading', 'Subsection heading', 'Card heading', 'Small heading', 'Detail heading']
const spacing = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16]

export default function DesignSystemDemo() {
  return (
    <main id="main-content" className="design-demo container section stack" tabIndex={-1}>
      <header className="design-demo__intro card stack">
        <p className="text-label design-demo__brand">OneSuite</p>
        <h1>Design system</h1>
        <p className="text-lead measure">Shared styles for typography, color, layout, and interaction.</p>
        <nav className="cluster text-nav" aria-label="Style guide sections">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </header>

      <div className="grid grid--two">
        <section id="typography" className="card stack" aria-labelledby="typography-title">
          <h2 id="typography-title" className="text-h4">Typography</h2>
          <p className="text-small text-muted">Inter Tight · 400, 500, 600</p>
          <dl className="stack design-demo__specimens">
            {headings.map((label, index) => {
              const level = index + 1
              return (
                <div className="design-demo__specimen" key={label}>
                  <dt><code>H{level}</code></dt>
                  <dd className={`text-h${level}`}>{label}</dd>
                </div>
              )
            })}
          </dl>
          <div className="stack design-demo__paragraphs">
            <p className="text-lead">Lead copy introduces a section.</p>
            <p>Body copy explains the details in a comfortable reading rhythm.</p>
            <p className="text-small text-muted">Small, muted text supports captions and annotations.</p>
          </div>
        </section>

        <section id="palette" className="card stack" aria-labelledby="palette-title">
          <h2 id="palette-title" className="text-h4">Palette</h2>
          <ul className="design-demo__palette">
            {swatches.map(([label, token]) => (
              <li key={token}>
                <span className="design-demo__swatch" style={{ '--swatch': `var(${token})` }} aria-hidden="true" />
                <strong>{label}</strong>
                <code>{token}</code>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section id="components" className="stack" aria-labelledby="components-title">
        <h2 id="components-title" className="text-h3">Components</h2>
        <div className="card stack">
          <h3 className="text-h4">Buttons</h3>
          <div className="cluster">
            <a className="button" href="#palette">View palette</a>
            <a className="button button--secondary" href="#spacing">View spacing</a>
            <button type="button" className="button" disabled>Disabled</button>
          </div>
        </div>
        <div className="grid grid--three">
          <article className="card stack">
            <h3 className="text-h4">Standard card</h3>
            <p>White surface with a subtle border and shadow.</p>
          </article>
          <article className="card card--tinted stack">
            <h3 className="text-h4">Tinted card</h3>
            <p>Alternate surface for grouping related content.</p>
          </article>
          <a className="card card--interactive stack" href="#spacing">
            <h3 className="text-h4">Interactive card</h3>
            <p>Explore the spacing scale.</p>
          </a>
        </div>
      </section>

      <section id="spacing" className="card stack" aria-labelledby="spacing-title">
        <h2 id="spacing-title" className="text-h4">Spacing</h2>
        <p className="measure">The scale sets the space inside cards and between elements. Fluid layout tokens set the gutters, grid gaps, and section padding.</p>
        <ul className="design-demo__spacing">
          {spacing.map((step) => {
            const token = `--space-${step}`
            return (
              <li key={token}>
                <span className="design-demo__ruler" style={{ '--ruler-size': `var(${token})` }} aria-hidden="true" />
                <code>{token}</code>
              </li>
            )
          })}
        </ul>
        <div className="cluster">
          {['--container-max', '--container-padding', '--grid-gap', '--section-space'].map((token) => (
            <code key={token}>{token}</code>
          ))}
        </div>
      </section>
    </main>
  )
}
