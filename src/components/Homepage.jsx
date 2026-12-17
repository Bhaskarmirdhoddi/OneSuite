import { Hero } from './HomeIntro.jsx'
import { CapabilitiesSection, HandoffsSection, IntegrationsSection, WorkflowSection } from './HomeInteractive.jsx'
import { AnalyticsSection, AutomationSection, EmployeeSupport, FeatureSection, FinalCTA, OperationsSection, ProductStrip } from './HomeSections.jsx'

export default function Homepage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <ProductStrip />
      <FeatureSection />
      <WorkflowSection />
      <CapabilitiesSection />
      <EmployeeSupport />
      <AutomationSection />
      <HandoffsSection />
      <IntegrationsSection />
      <AnalyticsSection />
      <OperationsSection />
      <FinalCTA />
    </main>
  )
}
