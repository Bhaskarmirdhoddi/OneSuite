import { useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { Status } from './HomeIntro.jsx'
import { PlatformIcon } from './PlatformIcon.jsx'
import { departments, requests, statusTones } from './serviceManagementData.js'

export function ServiceWindow({ title, children, className = '' }) {
  return (
    <div className={`card service-window ${className}`}>
      <div className="service-window-bar">
        <img src="/onesuite.svg" alt="" width="22" height="22" />
        <strong>{title}</strong>
        <span>Sample workspace</span>
      </div>
      {children}
    </div>
  )
}

export function RequestStatus({ request }) {
  return <Status tone={statusTones[request.status]}>{request.status}</Status>
}

function RequestTable({ entries, onSelect }) {
  return (
    <table className="service-table" aria-label="Workspace requests">
      <thead><tr><th scope="col">Request</th><th scope="col">Status</th><th scope="col">Owner</th><th scope="col">Priority</th></tr></thead>
      <tbody>
        {entries.map(request => (
          <tr key={request.id}>
            <th scope="row">
              {onSelect ? <button className="service-record-link" type="button" onClick={event => onSelect(request, event.currentTarget)}>{request.title}<ArrowUpRight /></button> : <strong>{request.title}</strong>}
              <span className="service-record-id">{request.id} · {request.team}</span>
            </th>
            <td><RequestStatus request={request} /></td>
            <td>{request.owner}</td>
            <td><span className={`service-priority tone-${request.priority === 'High' ? 'amber' : 'violet'}`}>{request.priority}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function WorkspaceSummary() {
  const stats = [
    ['inbox', 'All requests', requests.length, 'violet'],
    ['flow', 'In progress', requests.filter(({ status }) => status === 'In progress').length, 'blue'],
    ['check', 'Resolved', requests.filter(({ status }) => status === 'Resolved').length, 'mint'],
  ]

  return (
    <dl className="service-stats">
      {stats.map(([icon, label, value, tone]) => (
        <div key={label}>
          <span className={`icon-tile tone-${tone}`}><PlatformIcon name={icon} /></span>
          <dt>{label}</dt><dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function WorkspacePreview({ compact }) {
  return (
    <ServiceWindow title="Service workspace" className="service-preview">
      <div className="service-window-content">
        <WorkspaceSummary />
        <div className="service-preview-grid">
          <div className="service-widget">
            <p className="service-widget-title"><PlatformIcon name="inbox" /> Workspace requests</p>
            <RequestTable entries={requests.slice(0, compact ? 2 : 4)} />
          </div>
          {!compact && (
            <div className="service-widget service-preview-activity">
              <p className="service-widget-title"><PlatformIcon name="flow" /> Recent activity</p>
              <ul className="plain-list">
                {requests.slice(0, 3).map(request => (
                  <li key={request.id}><span className="service-dot" /><div><strong>{request.title}</strong><small>{request.activity}</small></div></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </ServiceWindow>
  )
}

export default function ServiceWorkspace({ dialog, setRequest }) {
  const [query, setQuery] = useState('')
  const [team, setTeam] = useState('')
  const [status, setStatus] = useState('')
  const term = query.trim().toLowerCase()
  const filtered = requests.filter(request =>
    (!team || request.team === team) && (!status || request.status === status) &&
    Object.values(request).some(value => value.toLowerCase().includes(term)),
  )

  function inspect(request, trigger) {
    setRequest(request)
    trigger.focus()
    dialog.current.showModal()
  }

  return (
    <div data-motion-panel>
      <ServiceWindow title="Requests">
        <div className="service-window-content">
          <WorkspaceSummary />
          <div className="service-widget">
            <div className="service-toolbar">
              <label className="service-search"><Search aria-hidden="true" /><input type="search" placeholder="Search requests" aria-label="Search requests" value={query} onChange={event => setQuery(event.target.value)} /></label>
              <label><span>Department</span><select value={team} onChange={event => setTeam(event.target.value)}><option value="">All teams</option>{departments.map(({ name }) => <option key={name}>{name}</option>)}</select></label>
              <label><span>Status</span><select value={status} onChange={event => setStatus(event.target.value)}><option value="">All statuses</option>{Object.keys(statusTones).map(name => <option key={name}>{name}</option>)}</select></label>
            </div>
            <RequestTable entries={filtered} onSelect={inspect} />
            <p className="service-results" role="status">{filtered.length ? `Showing ${filtered.length} of ${requests.length} requests` : 'No requests match your filters.'}</p>
          </div>
        </div>
      </ServiceWindow>
    </div>
  )
}
