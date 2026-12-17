import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { Status } from './HomeIntro.jsx'
import { SectionHeading } from './HomeInteractive.jsx'
import LicenseProductTour from './LicenseProductTour.jsx'
import { CommitmentChart, ExpenditureBars, LicenseHierarchy, LicenseIllustration, LicenseUtilization } from './LicenseVisuals.jsx'
import { PlatformIcon } from './PlatformIcon.jsx'
import { agreement, benefits, features, organization, process, tourQuestions } from './licenseManagementData.js'
import '../styles/license-management.css'

function LicenseHero({ requestDemo }) {
  return (
    <section className="license-hero" aria-labelledby="license-title" data-motion-hero>
      <div className="license-hero-sky" aria-hidden="true" data-hero-sky />
      <div className="container">
        <div className="license-hero-copy stack" data-hero-scroll-copy>
          <p className="eyebrow license-eyebrow" data-hero-copy><PlatformIcon name="layers" /> LICENSE MANAGEMENT</p>
          <h1 id="license-title" data-hero-copy>Software license management <span>for the modern enterprise.</span></h1>
          <p className="measure" data-hero-copy>Administer software entitlements and coordinate license operations across your organization, from a dedicated enterprise workspace.</p>
          <div className="cluster license-actions" data-hero-copy>
            <a className="button" href="#experience">Explore the product <ArrowDownRight aria-hidden="true" /></a>
            <button className="button button--secondary" onClick={requestDemo}>Request a demo</button>
          </div>
        </div>
        <div className="license-hero-stage" data-hero-scroll-board>
          <div className="card license-hero-board" data-hero-board>
            <div className="license-window-bar">
              <img src="/onesuite.svg" alt="" width="24" height="24" />
              <span>OneSuite <span className="license-window-path">/ License Management</span></span>
              <Status>Sample record</Status>
            </div>
            <div className="license-agreement stack">
              <div className="license-agreement-heading">
                <span className="icon-tile tone-violet"><PlatformIcon name="layers" /></span>
                <div><p className="text-small">Software record / {agreement.id}</p><h2 className="text-h4">{agreement.name}</h2></div>
              </div>
              <LicenseUtilization />
            </div>
          </div>
          <div className="license-float license-float--status" data-hero-float>
            <div className="card license-float-card">
              <span className="icon-tile tone-mint"><PlatformIcon name="check" /></span>
              <div><small>License agreement</small><strong>{agreement.status}</strong></div>
            </div>
          </div>
          <div className="license-float license-float--owner" data-hero-float>
            <div className="card license-float-card">
              <span className="icon-tile tone-blue"><PlatformIcon name="people" /></span>
              <div><small>Agreement owner</small><strong>{agreement.owner}</strong></div>
            </div>
          </div>
        </div>
        <nav className="license-section-links" aria-label="License Management sections">
          <a href="#portfolio">Business value</a>
          <a href="#experience">Product tour</a>
          <a href="#insights">Insights</a>
          <a href="#enterprise">Enterprise</a>
        </nav>
      </div>
    </section>
  )
}

function LicenseFeatures() {
  return (
    <section className="section license-feature-band" id="portfolio" aria-labelledby="license-features-title">
      <div className="container">
        <SectionHeading id="license-features-title" title="Manage your software investments with confidence." />
        <div className="grid license-feature-grid" data-motion-features>
          {features.map(({ title, description, action, href, visual }) => (
            <article className="card card--interactive license-feature-card" key={title}>
              <h3 className="text-h5">{title}</h3>
              <p className="text-small">{description}</p>
              <a className="license-link" href={href}>{action} <ArrowRight aria-hidden="true" /></a>
              <LicenseIllustration kind={visual} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function LicenseBenefits() {
  return (
    <section className="section license-benefit-band" aria-labelledby="license-benefits-title">
      <div className="container">
        <SectionHeading id="license-benefits-title" title="See the full picture across your software portfolio." />
        <div className="grid license-benefit-grid" data-motion-grid="article">
          {benefits.map(column => (
            <div className="stack" key={column[0][0]}>
              {column.map(([title, description, visual]) => (
                <article className="card card--interactive license-benefit" key={title}>
                  <LicenseIllustration kind={visual} />
                  <div className="stack">
                    <h3 className="text-h5">{title}</h3>
                    <p className="text-small">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function LicenseOrganization() {
  return (
    <section className="section license-organization" id="enterprise" aria-labelledby="license-organization-title">
      <div className="container grid license-org-grid">
        <div className="license-hierarchy-stage" data-motion-panel><LicenseHierarchy /></div>
        <div>
          <SectionHeading id="license-organization-title" title="Aligned with your organizational structure." align="left">
            Establish consistent administration while accommodating the responsibilities and policies of individual business units.
          </SectionHeading>
          <ul className="plain-list stack license-org-list" data-motion-grid>
            {organization.map(([icon, title, description]) => (
              <li key={title}>
                <span className="icon-tile"><PlatformIcon name={icon} /></span>
                <div><h3 className="text-h5">{title}</h3><p className="text-small">{description}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function LicenseProcess() {
  return (
    <section className="section" aria-labelledby="license-process-title">
      <div className="container">
        <SectionHeading id="license-process-title" title="A Smarter Approach to Managing Enterprise Software.">
          Software requirements evolve with every new project, employee, and business initiative. Managing these changes effectively requires a coordinated approach to technology investment and resource planning.
        </SectionHeading>
        <ol className="plain-list license-process" data-motion-stack>
          {process.map(([title, description, visual], index) => (
            <li className="license-step-layer" key={title} style={{ '--license-step-index': index }}>
              <article className="card license-step" data-motion-panel>
                <div className="license-step-copy">
                  <span className="license-step-number" aria-hidden="true">0{index + 1}</span>
                  <h3 className="text-h4">{title}</h3>
                  <p className="text-small">{description}</p>
                </div>
                <LicenseIllustration kind={visual} />
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function LicenseAnalytics() {
  return (
    <section className="section license-analytics" id="insights" aria-labelledby="license-analytics-title">
      <div className="container">
        <SectionHeading id="license-analytics-title" title="Bring software commitments into financial planning.">
          Give leadership a consolidated perspective on expenditure across business functions and upcoming contractual obligations.
        </SectionHeading>
        <div className="card license-analytics-board" data-motion-panel>
          <header className="license-window-bar"><strong>Financial overview</strong><Status>Illustrative reporting data</Status></header>
          <div className="license-analytics-grid">
            <div className="license-analytics-spend stack">
              <h3 className="text-h5">Annual expenditure by function</h3>
              <ExpenditureBars />
            </div>
            <div className="license-analytics-renewals stack">
              <div className="license-analytics-totals" data-motion-grid>
                <div><span>Annual commitment</span><strong>$124.8k</strong></div>
                <div><span>Upcoming commitments</span><strong>$18.6k</strong></div>
              </div>
              <div className="license-renewal-chart">
                <p className="eyebrow">RENEWAL COMMITMENTS</p>
                <CommitmentChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function LicenseFAQ() {
  return (
    <section className="section license-faq" aria-labelledby="license-faq-title">
      <div className="container">
        <SectionHeading id="license-faq-title" title="Frequently asked questions" />
        <div className="grid license-faq-grid" data-motion-grid>
          {tourQuestions.map(([question, answer]) => (
            <details className="card license-question" key={question}>
              <summary>{question}<PlatformIcon name="plus" /></summary>
              <p className="text-small">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function DemoDialog({ dialog }) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <dialog className="card license-dialog" ref={dialog} aria-labelledby="license-demo-title" onClose={() => setSubmitted(false)}>
      <h3 className="text-h4" id="license-demo-title">Request a product demonstration</h3>
      <form className="stack" onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
        <label>Name<input autoComplete="name" required /></label>
        <label>Work email<input type="email" autoComplete="email" required /></label>
        <label>Organization<input autoComplete="organization" required /></label>
        <div className="cluster">
          <button className="button">Submit preview request</button>
          <button type="button" className="button button--secondary" onClick={() => dialog.current.close()}>Cancel</button>
        </div>
        <p className="text-small" role="status">{submitted ? 'Preview only. No information has been sent.' : 'This form is a preview.'}</p>
      </form>
    </dialog>
  )
}

export default function LicenseManagementPage() {
  const demo = useRef(null)
  const requestDemo = () => demo.current.showModal()

  useEffect(() => {
    const previous = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.content
    document.title = 'Software License Management | OneSuite'
    if (description) description.content = 'Administer software entitlements, track license capacity, and coordinate renewals in the OneSuite License Management workspace.'
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    return () => {
      document.title = previous
      if (description) description.content = previousDescription
    }
  }, [])

  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <LicenseHero requestDemo={requestDemo} />
        <LicenseFeatures />
        <LicenseBenefits />
        <section className="section license-tour" id="experience" aria-labelledby="license-tour-title">
          <div className="container">
            <SectionHeading id="license-tour-title" title="Explore the license management workspace.">
              Navigate the sample environment, inspect records, and review the information available to operational teams.
            </SectionHeading>
            <LicenseProductTour />
          </div>
        </section>
        <LicenseOrganization />
        <LicenseProcess />
        <LicenseAnalytics />
        <LicenseFAQ />
        <section className="section license-cta" data-motion-cta id="get-started" aria-labelledby="license-cta-title">
          <div className="container stack">
            <SectionHeading id="license-cta-title" title="Evaluate OneSuite for your enterprise.">
              Arrange a product walkthrough focused on your organization's software management requirements.
            </SectionHeading>
            <button className="button" onClick={requestDemo}>Schedule a demo <ArrowRight aria-hidden="true" /></button>
          </div>
        </section>
      </main>
      <DemoDialog dialog={demo} />
    </>
  )
}

