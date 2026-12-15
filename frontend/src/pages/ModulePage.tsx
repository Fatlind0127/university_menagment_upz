import { useState, type FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import { Check, Download, Ellipsis, Filter, Plus, Search, X } from 'lucide-react'
import { moduleDefinitions, statusTone } from '../data'

export default function ModulePage() {
  const { moduleId } = useParams()
  return <ModuleContent key={moduleId} moduleId={moduleId} />
}

function ModuleContent({ moduleId }: { moduleId?: string }) {
  const definition = moduleDefinitions[moduleId ?? '']
  const [rows, setRows] = useState<Array<Record<string, string>>>(definition?.rows ?? [])
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [modalOpen, setModalOpen] = useState(false)
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState('')

  const statusColumn = definition?.columns.find((column) => /status|session/i.test(column))
  const statusOptions = statusColumn
    ? Array.from(new Set(rows.map((row) => row[statusColumn] ?? '').filter(Boolean)))
    : []
  const visibleRows = rows.filter((row) => {
    const matchesSearch = Object.values(row).some((value) => value.toLowerCase().includes(query.toLowerCase()))
    const matchesStatus = statusFilter === 'All statuses' || !statusColumn || row[statusColumn] === statusFilter
    return matchesSearch && matchesStatus
  })

  if (!definition) {
    return <section className="empty-state"><h1>Module not found</h1><p>This area is not part of the current preview.</p></section>
  }

  function openCreateDialog() {
    const initialValues = Object.fromEntries(definition.columns.map((column) => [column, '']))
    setFormValues(initialValues)
    setModalOpen(true)
  }

  function savePreviewRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanValues = Object.fromEntries(definition.columns.map((column) => [column, formValues[column]?.trim() || '—']))
    setRows((current) => [cleanValues, ...current])
    setModalOpen(false)
    setNotice('Added to this browser preview only. Nothing was written to MySQL.')
  }

  return (
    <div className="page-enter">
      <div className="page-heading module-heading">
        <div><p className="eyebrow"><span className="eyebrow-mark" /> UNIVERSITY MANAGEMENT</p><h1>{definition.title}</h1><p className="page-subtitle">{definition.subtitle}</p></div>
        <div className="heading-actions"><button className="button button-secondary" onClick={() => setNotice('Export will be connected to the Laravel reporting API.') }><Download size={16} /> Export</button><button className="button button-primary" onClick={openCreateDialog}><Plus size={17} /> {definition.action}</button></div>
      </div>

      <div className="module-summary-row">
        <div className="module-summary-card"><span>Records in preview</span><strong>{rows.length.toLocaleString()}</strong><small>Illustrative data only</small></div>
        <div className="module-summary-card"><span>Currently shown</span><strong>{visibleRows.length.toLocaleString()}</strong><small>After search and filters</small></div>
        <div className="module-summary-card module-summary-callout"><span className="summary-check"><Check size={15} /></span><div><strong>History-safe by design</strong><small>Academic records will be versioned and preserved.</small></div></div>
      </div>

      <section className="panel data-panel">
        <div className="data-toolbar">
          <div className="data-toolbar-title"><h2>{definition.title}</h2><span className="record-count">{rows.length} records</span></div>
          <div className="data-toolbar-controls">
            <label className="table-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records..." aria-label={`Search ${definition.title}`} /></label>
            {statusColumn && <label className="table-filter"><Filter size={15} /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status"><option>All statuses</option>{statusOptions.map((option) => <option key={option}>{option}</option>)}</select></label>}
            <button className="icon-button table-settings" aria-label="Table options" onClick={() => setNotice('Table preferences will be available in the connected portal.') }><Ellipsis size={19} /></button>
          </div>
        </div>
        {notice && <div className="inline-notice" role="status"><Check size={15} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={15} /></button></div>}
        <div className="table-scroll">
          <table className="data-table">
            <thead><tr>{definition.columns.map((column) => <th key={column}>{column}<span className="sort-caret">↕</span></th>)}<th aria-label="Row actions" /></tr></thead>
            <tbody>
              {visibleRows.map((row, index) => {
                const rowKey = row[definition.columns[0] ?? ''] || `${moduleId}-${index}`
                return <tr key={`${rowKey}-${index}`}>{definition.columns.map((column) => {
                  const value = row[column] ?? '—'
                  const isStatus = column === statusColumn
                  return <td key={column}>{isStatus ? <span className={`status-badge ${statusTone(value)}`}><span />{value}</span> : <span className={column === definition.columns[0] ? 'primary-cell' : ''}>{value}</span>}</td>
                })}<td><button className="quiet-icon row-more" aria-label={`More actions for ${rowKey}`} onClick={() => setNotice('Record actions are preview-only until authorization and backend workflows are connected.')}><Ellipsis size={18} /></button></td></tr>
              })}
              {visibleRows.length === 0 && <tr><td className="table-empty" colSpan={definition.columns.length + 1}>No records match this search. Try another term or clear the status filter.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="table-pagination"><span>Showing <strong>{visibleRows.length ? 1 : 0}–{visibleRows.length}</strong> of <strong>{visibleRows.length}</strong> visible records</span><div><button disabled aria-label="Previous page">‹</button><button className="current-page">1</button><button disabled aria-label="Next page">›</button></div></div>
      </section>

      <div className="preview-data-note"><Filter size={15} /> Search, status filtering and preview-only add-record interaction are available. Database-backed workflows are the next implementation phase.</div>

      {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false) }}>
        <section className="record-modal" role="dialog" aria-modal="true" aria-labelledby="record-modal-title">
          <div className="modal-heading"><div><p className="section-kicker">PREVIEW ACTION</p><h2 id="record-modal-title">{definition.action}</h2></div><button className="icon-button" onClick={() => setModalOpen(false)} aria-label="Close dialog"><X size={19} /></button></div>
          <p className="modal-explainer">This creates a temporary row in the current browser session only. It will not be sent to the database.</p>
          <form onSubmit={savePreviewRecord}>
            <div className="modal-fields">{definition.columns.map((column) => <label key={column}>{column}<input value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} placeholder={`Enter ${column.toLowerCase()}`} required /></label>)}</div>
            <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="button button-primary"><Check size={16} /> Add preview record</button></div>
          </form>
        </section>
      </div>}
    </div>
  )
}
