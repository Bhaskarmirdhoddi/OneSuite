import { useEffect, useRef, useState } from 'react'
import { Brand, MotionLabel, PlatformIcon } from './PlatformIcon.jsx'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { platformProducts } from './homepageData.js'
import '../styles/platform-menu.css'

const serviceProduct = platformProducts.find(([name]) => name === 'Service Management')

export default function SiteHeader({ home = '', cta = '#get-started' }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef(null)
  const platform = useRef(null)
  const header = useRef(null)
  const destination = href => href.startsWith('#') ? home + href : href

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    const onOutside = (event) => {
      if (!header.current.contains(event.target)) {
        setOpen(false)
        platform.current.open = false
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('pointerdown', onOutside)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('pointerdown', onOutside)
    }
  }, [])

  function close() {
    setOpen(false)
    platform.current.open = false
  }

  function handleEscape(event) {
    if (event.key !== 'Escape') return
    if (platform.current.open) {
      platform.current.open = false
      platform.current.querySelector('summary').focus()
    } else if (open) {
      setOpen(false)
      menu.current.focus()
    }
  }

  return (
    <header ref={header} className="site-header" data-scrolled={scrolled} onKeyDown={handleEscape}>
      <div className="container site-header__inner">
        <Brand linked href={home || '#top'} />
        <button className="site-header__toggle icon-control" type="button" ref={menu} aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => open ? close() : setOpen(true)}>
          <PlatformIcon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="main-navigation" className="site-nav text-nav" data-open={open} aria-label="Main navigation">
          <details ref={platform} className="site-nav__platform">
            <summary><MotionLabel>Platform</MotionLabel><PlatformIcon name="chevron" /></summary>
            <div className="platform-menu card">
              <div className="platform-menu__products stack">
                <a className="platform-menu__overview" href={destination('#platform')} onClick={close}>Platform overview <ArrowRight /></a>
                <ul className="plain-list platform-menu__grid">
                  {platformProducts.map(([name, icon, href, description]) => (
                    <li key={name}>
                      <a className="platform-menu__product" href={destination(href)} onClick={close} aria-current={href === window.location.pathname ? 'page' : undefined}>
                        <span className="icon-tile"><PlatformIcon name={icon} /></span>
                        <span><strong>{name}</strong><small>{description}</small></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <a className="platform-menu__featured" href={serviceProduct[2]} onClick={close}>
                <span className="icon-tile"><PlatformIcon name={serviceProduct[1]} /></span>
                <span><strong className="text-h4">{serviceProduct[0]}</strong><span>Connect IT, HR, and Operations in one service workspace.</span></span>
                <span className="platform-menu__featured-link">Explore the workspace <ArrowDownRight /></span>
              </a>
            </div>
          </details>
          <a href={destination('#workflows')} onClick={close}><MotionLabel>How it works</MotionLabel></a>
          <a href={destination('#teams')} onClick={close}><MotionLabel>For your team</MotionLabel></a>
          <a href={destination('#integrations')} onClick={close}><MotionLabel>Integrations</MotionLabel></a>
          <a className="button site-nav__cta" href={cta} onClick={close}>Get started</a>
        </nav>
        <a className="button site-header__cta" href={cta}>Get started</a>
      </div>
    </header>
  )
}
