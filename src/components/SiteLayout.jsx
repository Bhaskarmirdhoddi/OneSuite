import { useRef } from 'react'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'
import { useSiteMotion } from './useSiteMotion.js'

export default function SiteLayout({ children, home = '', cta, className }) {
  const root = useRef(null)
  useSiteMotion(root)

  return (
    <div id="top" className={className ? `homepage ${className}` : 'homepage'} ref={root}>
      <a className="skip-link button" href="#main-content">Skip to content</a>
      <SiteHeader home={home} cta={cta} />
      {children}
      <SiteFooter home={home} />
    </div>
  )
}
