import { lazy, Suspense } from 'react'
import DesignSystemDemo from './components/DesignSystemDemo.jsx'
import Homepage from './components/Homepage.jsx'
import SiteLayout from './components/SiteLayout.jsx'
import { helpDeskPath } from './components/homepageData.js'

const LicenseManagementPage = lazy(() => import('./components/LicenseManagementPage.jsx'))
const ServiceManagementPage = lazy(() => import('./components/ServiceManagementPage.jsx'))
const HelpDeskAgentPage = lazy(() => import('./components/HelpDeskAgentPage.jsx'))

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (path === '/style-guide') return <SiteLayout home="/" cta="/#get-started"><DesignSystemDemo /></SiteLayout>
  if (path === helpDeskPath) {
    return (
      <Suspense>
        <SiteLayout home="/" cta="/#get-started"><HelpDeskAgentPage /></SiteLayout>
      </Suspense>
    )
  }
  if (path === '/product/service-management') {
    return (
      <Suspense>
        <SiteLayout home="/" cta="/#get-started"><ServiceManagementPage /></SiteLayout>
      </Suspense>
    )
  }
  if (path === '/product/license-management') {
    return (
      <Suspense>
        <SiteLayout home="/" className="license-page"><LicenseManagementPage /></SiteLayout>
      </Suspense>
    )
  }
  return <SiteLayout><Homepage /></SiteLayout>
}
