import { Brand, MotionLabel } from './PlatformIcon.jsx'
import { platformProducts, products } from './homepageData.js'

const footerGroups = [
  ['Build & support', platformProducts.slice(0, 3).map(([name, , href]) => [name, href])],
  ['Manage & connect', products.filter(([name]) => name !== 'Service Management').map(([name, , href]) => [name, href])],
  ['Explore OneSuite', [['How it works', '#workflows'], ['For your team', '#teams'], ['Integrations', '#integrations']]],
]

export default function SiteFooter({ home = '' }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__columns">
          <div className="stack"><Brand linked href={home || '#top'} /><p>IT operations, all in one place.</p></div>
          {footerGroups.map(([label, items]) => (
                <nav className="stack" key={label} aria-label={label}><h2 className="text-h6">{label}</h2><ul className="plain-list stack">{items.map(([name, href]) => <li key={name}><a href={href.startsWith('#') ? home + href : href}><MotionLabel>{name}</MotionLabel></a></li>)}</ul></nav>
          ))}
        </div>
        <div className="site-footer__wordmark" aria-hidden="true"><span>OneSuite</span></div>
        <div className="site-footer__legal"><p>© {new Date().getFullYear()} OneSuite. All rights reserved.</p><a href="#top"><MotionLabel>Back to top</MotionLabel></a></div>
      </div>
    </footer>
  )
}
