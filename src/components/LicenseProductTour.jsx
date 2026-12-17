import { useRef, useState } from 'react'
import { Status } from './HomeIntro.jsx'
import { Brand, PlatformIcon } from './PlatformIcon.jsx'
import { workspaceModules } from './licenseManagementData.js'

const statusTones = {
  Active: 'mint', Approved: 'mint', Received: 'mint',
  Pending: 'amber', Review: 'amber', Scheduled: 'blue',
}

export default function LicenseProductTour() {
  const [current, setCurrent] = useState('Inventory')
  const [search, setSearch] = useState('')
  const [record, setRecord] = useState(null)
  const detail = useRef(null)
  const { headings, records } = workspaceModules[current]
  const query = search.trim().toLowerCase()
  const results = records.filter(row => row.join(' ').toLowerCase().includes(query))

  function selectModule(name) {
    if (name === current) return
    setCurrent(name)
    setSearch('')
  }

  function openRecord(row) {
    setRecord(row)
    detail.current.showModal()
  }

  return (
    <div className="card license-workspace" data-motion-panel>
      <header className="license-window-bar">
        <Brand />
        <span className="license-window-path">/ License Management</span>
        <Status>Sample workspace</Status>
      </header>
      <div className="license-workspace-layout">
        <nav className="license-workspace-nav" aria-label="Sample workspace views">
          {Object.entries(workspaceModules).map(([name, { icon }]) => (
            <button type="button" aria-pressed={name === current} aria-controls="license-records" key={name} onClick={() => selectModule(name)}>
              <PlatformIcon name={icon} />{name}
            </button>
          ))}
        </nav>
        <div className="license-workspace-main" id="license-records" aria-labelledby="license-module-title">
          <div className="license-workspace-toolbar">
            <h3 className="text-h4" id="license-module-title">{current}</h3>
            <label className="license-search">
              <PlatformIcon name="search" />
              <input type="search" aria-label={`Search ${current.toLowerCase()} records`} placeholder="Search records" value={search} onChange={event => setSearch(event.target.value)} />
            </label>
          </div>
          <div className="license-table-scroll" role="region" aria-label={`${current} records`} tabIndex={0}>
            <table key={current}>
              <thead>
                <tr>{headings.map(heading => <th scope="col" key={heading}>{heading}</th>)}</tr>
              </thead>
              <tbody>
                {results.map(row => (
                  <tr key={row[0]} onClick={() => openRecord(row)}>
                    <th scope="row"><button type="button" onClick={event => { event.stopPropagation(); openRecord(row) }}>{row[0]}</button></th>
                    {row.slice(1).map((value, index) => (
                      <td key={headings[index + 1]}>
                        {headings[index + 1] === 'Status' ? <Status tone={statusTones[value]}>{value}</Status> : value}
                      </td>
                    ))}
                  </tr>
                ))}
                {!results.length && <tr><td colSpan={headings.length}>No records match your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <p className="text-small" aria-live="polite">{results.length} {results.length === 1 ? 'record' : 'records'} · Select a record to view details.</p>
        </div>
      </div>
      <dialog ref={detail} className="card license-dialog" aria-labelledby="license-record-title">
        {record && <>
          <h3 className="text-h4" id="license-record-title">{record[0]}</h3>
          <dl className="stack">
            {headings.map((heading, index) => <div key={heading}><dt>{heading}</dt><dd>{record[index]}</dd></div>)}
          </dl>
        </>}
        <form method="dialog"><button className="button button--secondary">Close</button></form>
      </dialog>
    </div>
  )
}

