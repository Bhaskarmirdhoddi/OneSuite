const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  inbox: 'M5 4h14l3 10v5H2v-5z M2 14h6l2 3h4l2-3h6',
  flow: 'M3 3h6v6H3z M15 15h6v6h-6z M9 6h6a3 3 0 0 1 3 3v6 M6 9v6a3 3 0 0 0 3 3h6',
  layers: 'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  device: 'M4 4h16v12H4z M2 20h20 M9 20l1-4m5 4-1-4',
  people: 'M16 21v-3a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v3 M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M16 5a3 3 0 0 1 0 6 M18 14a4 4 0 0 1 3 4v3',
  check: 'm5 12 4 4L19 6',
  shield: 'm12 2 8 4v5c0 5-3 8-8 11-5-3-8-6-8-11V6z M8 12l3 3 5-6',
  chart: 'M3 3v18h18 M7 15v-4 M12 15V6 M17 15V9',
  settings: 'M4 6h16 M4 12h16 M4 18h16 M8 4v4 M16 10v4 M11 16v4',
  search: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5',
  plus: 'M12 5v14 M5 12h14',
  menu: 'M3 6h18 M3 12h18 M3 18h18',
  close: 'm6 6 12 12 M18 6 6 18',
  chevron: 'm6 9 6 6 6-6',
  play: 'm8 5 11 7-11 7z',
  pause: 'M9 5v14m6-14v14',
  sparkle: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
}

export function PlatformIcon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export function MotionLabel({ children }) {
  return <span className="motion-label"><span>{children}</span><span aria-hidden="true">{children}</span></span>
}

export function Brand({ linked = false, href = '#top' }) {
  const contents = <><img src="/onesuite.svg" alt="" width="26" height="26" /> OneSuite</>
  return linked
    ? <a href={href} className="brand" aria-label="OneSuite home">{contents}</a>
    : <span className="brand">{contents}</span>
}
