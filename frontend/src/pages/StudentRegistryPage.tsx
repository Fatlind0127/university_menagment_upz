import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowUpDown,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  GraduationCap,
  Plus,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import { statusTone, studentRecords, type StudentRecord } from '../data'

type SortField = 'fullName' | 'studentId' | 'program' | 'year'
type ProfileTab = 'Overview' | 'Academic record' | 'Activity'
type StudentDraft = Omit<StudentRecord, 'id' | 'status'>

const pageSize = 6
const statusFilters = ['All students', 'Active', 'Pending', 'On leave', 'Graduated']
const programs = Array.from(new Set(studentRecords.map((student) => student.program))).sort()

const emptyDraft: StudentDraft = {
  fullName: '',
  studentId: '',
  program: '',
  faculty: '',
  year: 'Year 1',
  admittedOn: new Date().toISOString().slice(0, 10),
}

function initials(fullName: string) {
  return fullName.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`
}

export default function StudentRegistryPage() {
  const [records, setRecords] = useState(studentRecords)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All students')
  const [programFilter, setProgramFilter] = useState('All programmes')
  const [sortField, setSortField] = useState<SortField>('fullName')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [profileTab, setProfileTab] = useState<ProfileTab>('Overview')
  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [draft, setDraft] = useState<StudentDraft>(emptyDraft)
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')

  const filteredRecords = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase()
    return records
      .filter((student) => {
        const matchesSearch = !searchTerm
          || [student.fullName, student.studentId, student.program, student.faculty]
            .some((value) => value.toLocaleLowerCase().includes(searchTerm))
        const matchesStatus = statusFilter === 'All students' || student.status === statusFilter
        const matchesProgram = programFilter === 'All programmes' || student.program === programFilter
        return matchesSearch && matchesStatus && matchesProgram
      })
      .sort((left, right) => {
        const result = left[sortField].localeCompare(right[sortField], undefined, { numeric: true, sensitivity: 'base' })
        return sortDirection === 'asc' ? result : -result
      })
  }, [programFilter, query, records, sortDirection, sortField, statusFilter])

  const pageCount = Math.max(1, Math.ceil(filteredRecords.length / pageSize))
  const visibleRecords = filteredRecords.slice((page - 1) * pageSize, page * pageSize)
  const statusCounts = records.reduce<Record<string, number>>((counts, student) => {
    counts[student.status] = (counts[student.status] ?? 0) + 1
    return counts
  }, {})

  function resetPage() {
    setPage(1)
  }

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDirection((direction) => direction === 'asc' ? 'desc' : 'asc')
      return
    }
    setSortField(field)
    setSortDirection('asc')
  }

  function exportCsv() {
    const columns: Array<keyof StudentRecord> = ['fullName', 'studentId', 'program', 'faculty', 'year', 'status', 'admittedOn']
    const header = ['Student', 'Student ID', 'Programme', 'Faculty', 'Year', 'Status', 'Admission date']
    const csv = [
      header.map(csvCell).join(','),
      ...filteredRecords.map((student) => columns.map((column) => csvCell(student[column])).join(',')),
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'upz-student-registry-preview.csv'
    link.style.display = 'none'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setNotice(`Exported ${filteredRecords.length} preview ${filteredRecords.length === 1 ? 'record' : 'records'}.`)
  }

  function openAddDialog() {
    setDraft(emptyDraft)
    setFormError('')
    setAddDialogOpen(true)
  }

  function addStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedId = draft.studentId.trim().toUpperCase()
    if (records.some((student) => student.studentId.toUpperCase() === normalizedId)) {
      setFormError('That student ID is already in use. Student IDs must be unique.')
      return
    }

    const program = programs.find((item) => item === draft.program)
    const source = studentRecords.find((student) => student.program === program)
    const admittedOn = draft.admittedOn
      ? new Date(`${draft.admittedOn}T00:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      : 'Not set'
    const student: StudentRecord = {
      ...draft,
      id: `student-${normalizedId.toLowerCase()}`,
      fullName: draft.fullName.trim(),
      studentId: normalizedId,
      program: program ?? draft.program.trim(),
      faculty: source?.faculty ?? 'Faculty to be assigned',
      status: 'Pending',
      admittedOn,
    }

    setRecords((current) => [student, ...current])
    setStatusFilter('All students')
    setProgramFilter('All programmes')
    setQuery('')
    resetPage()
    setAddDialogOpen(false)
    setNotice('Student added to this browser preview only. Nothing was written to MySQL.')
  }

  function openProfile(student: StudentRecord) {
    setSelectedStudent(student)
    setProfileTab('Overview')
  }

  return (
    <div className="students-page page-enter">
      <div className="page-heading students-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-mark" /> PEOPLE &amp; PROFILES</p>
          <h1>Student registry</h1>
          <p className="page-subtitle">A clear view of student identity, programme and academic standing.</p>
        </div>
        <div className="heading-actions">
          <button className="button button-secondary" onClick={exportCsv}><Download size={16} /> Export list</button>
          <button className="button button-primary" onClick={openAddDialog}><Plus size={17} /> Add student</button>
        </div>
      </div>

      <section className="student-metrics" aria-label="Student registry summary">
        <article className="student-metric-card">
          <span className="student-metric-icon blue"><Users size={18} /></span>
          <div><small>Total students</small><strong>{records.length.toLocaleString()}</strong><span>Across all programmes</span></div>
        </article>
        <article className="student-metric-card">
          <span className="student-metric-icon green"><Check size={18} /></span>
          <div><small>Active</small><strong>{(statusCounts.Active ?? 0).toLocaleString()}</strong><span>Currently enrolled</span></div>
        </article>
        <article className="student-metric-card">
          <span className="student-metric-icon gold"><CalendarDays size={18} /></span>
          <div><small>Awaiting review</small><strong>{(statusCounts.Pending ?? 0).toLocaleString()}</strong><span>Pending registration</span></div>
        </article>
        <article className="student-metric-card">
          <span className="student-metric-icon violet"><GraduationCap size={18} /></span>
          <div><small>Programmes</small><strong>{programs.length.toLocaleString()}</strong><span>In this preview</span></div>
        </article>
      </section>

      <section className="student-registry-panel panel">
        <div className="student-panel-heading">
          <div>
            <div className="student-panel-title-row"><h2>All students</h2><span className="record-count">{filteredRecords.length} records</span></div>
            <p>Search, filter and review student profiles.</p>
          </div>
          <span className="student-preview-label"><ShieldCheck size={14} /> Preview data</span>
        </div>

        <div className="student-filter-tabs" role="group" aria-label="Filter by student status">
          {statusFilters.map((status) => {
            const count = status === 'All students' ? records.length : statusCounts[status] ?? 0
            return (
              <button
                className={`student-filter-tab ${statusFilter === status ? 'is-selected' : ''}`}
                key={status}
                onClick={() => { setStatusFilter(status); resetPage() }}
                aria-pressed={statusFilter === status}
              >
                {status}<span>{count}</span>
              </button>
            )
          })}
        </div>

        <div className="student-toolbar">
          <label className="student-search">
            <Search size={17} />
            <input
              aria-label="Search students"
              placeholder="Search name, ID or programme..."
              value={query}
              onChange={(event) => { setQuery(event.target.value); resetPage() }}
            />
            {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(''); resetPage() }}><X size={15} /></button>}
          </label>
          <label className="student-program-filter">
            <span>Programme</span>
            <select aria-label="Filter by programme" value={programFilter} onChange={(event) => { setProgramFilter(event.target.value); resetPage() }}>
              <option>All programmes</option>
              {programs.map((program) => <option key={program}>{program}</option>)}
            </select>
          </label>
        </div>

        {notice && (
          <div className="inline-notice" role="status">
            <Check size={15} />{notice}
            <button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={15} /></button>
          </div>
        )}

        <div className="student-table-scroll">
          <table className="student-table">
            <thead>
              <tr>
                <th aria-sort={sortField === 'fullName' ? sortDirection === 'asc' ? 'ascending' : 'descending' : 'none'}>
                  <button onClick={() => toggleSort('fullName')}>Student <ArrowUpDown size={13} /></button>
                </th>
                <th aria-sort={sortField === 'studentId' ? sortDirection === 'asc' ? 'ascending' : 'descending' : 'none'}>
                  <button onClick={() => toggleSort('studentId')}>Student ID <ArrowUpDown size={13} /></button>
                </th>
                <th aria-sort={sortField === 'program' ? sortDirection === 'asc' ? 'ascending' : 'descending' : 'none'}>
                  <button onClick={() => toggleSort('program')}>Programme <ArrowUpDown size={13} /></button>
                </th>
                <th aria-sort={sortField === 'year' ? sortDirection === 'asc' ? 'ascending' : 'descending' : 'none'}>
                  <button onClick={() => toggleSort('year')}>Year <ArrowUpDown size={13} /></button>
                </th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {visibleRecords.map((student, index) => (
                <tr key={student.id}>
                  <td>
                    <button className="student-identity" onClick={() => openProfile(student)}>
                      <span className={`student-avatar student-avatar-${index % 4}`}>{initials(student.fullName)}</span>
                      <span><strong>{student.fullName}</strong><small>{student.faculty}</small></span>
                    </button>
                  </td>
                  <td><span className="student-id">{student.studentId}</span></td>
                  <td><span className="student-program">{student.program}</span></td>
                  <td>{student.year}</td>
                  <td><span className={`status-badge ${statusTone(student.status)}`}><span />{student.status}</span></td>
                  <td><button className="student-view-button" onClick={() => openProfile(student)}>View profile</button></td>
                </tr>
              ))}
              {visibleRecords.length === 0 && (
                <tr><td className="student-empty-state" colSpan={6}>
                  <Search size={20} />
                  <strong>No students found</strong>
                  <span>Try a different search or clear the selected filters.</span>
                  <button className="text-link" onClick={() => { setQuery(''); setStatusFilter('All students'); setProgramFilter('All programmes'); resetPage() }}>Clear filters</button>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="student-table-footer">
          <span>Showing <strong>{filteredRecords.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredRecords.length)}</strong> of <strong>{filteredRecords.length}</strong> students</span>
          <div className="student-pagination" aria-label="Student list pages">
            <button aria-label="Previous page" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}><ChevronLeft size={16} /></button>
            <span>Page {page} of {pageCount}</span>
            <button aria-label="Next page" disabled={page >= pageCount} onClick={() => setPage((current) => current + 1)}><ChevronRight size={16} /></button>
          </div>
        </div>
      </section>

      <div className="student-data-note">
        <ShieldCheck size={16} />
        <p><strong>Safe preview:</strong> these are illustrative records. Creating or exporting here does not read or modify the university database.</p>
      </div>

      {addDialogOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAddDialogOpen(false) }}>
          <section className="record-modal student-create-modal" role="dialog" aria-modal="true" aria-labelledby="student-create-title">
            <div className="modal-heading">
              <div><p className="section-kicker">STUDENT REGISTRY</p><h2 id="student-create-title">Add a student</h2></div>
              <button className="icon-button" onClick={() => setAddDialogOpen(false)} aria-label="Close dialog"><X size={19} /></button>
            </div>
            <p className="modal-explainer">Start a student profile in the local preview. The student ID is unique and cannot be changed after creation.</p>
            <form onSubmit={addStudent}>
              <div className="modal-fields student-form-fields">
                <label className="student-form-wide">Full name<input autoFocus required value={draft.fullName} onChange={(event) => setDraft((current) => ({ ...current, fullName: event.target.value }))} placeholder="Enter the student's name" /></label>
                <label>Student ID<input required value={draft.studentId} onChange={(event) => { setDraft((current) => ({ ...current, studentId: event.target.value })); setFormError('') }} placeholder="UPZ-26-0000" /></label>
                <label>Programme<select required value={draft.program} onChange={(event) => setDraft((current) => ({ ...current, program: event.target.value }))}><option value="">Select programme</option>{programs.map((program) => <option key={program}>{program}</option>)}</select></label>
                <label>Study year<select value={draft.year} onChange={(event) => setDraft((current) => ({ ...current, year: event.target.value }))}>{['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Year 6'].map((year) => <option key={year}>{year}</option>)}</select></label>
                <label>Admission date<input type="date" required value={draft.admittedOn} onChange={(event) => setDraft((current) => ({ ...current, admittedOn: event.target.value }))} /></label>
              </div>
              {formError && <p className="student-form-error" role="alert">{formError}</p>}
              <div className="student-form-status"><span className="status-badge warning"><span />Pending</span><small>New profiles start pending review.</small></div>
              <div className="modal-actions">
                <button type="button" className="button button-secondary" onClick={() => setAddDialogOpen(false)}>Cancel</button>
                <button type="submit" className="button button-primary"><Plus size={16} /> Add preview student</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {selectedStudent && (
        <div className="student-drawer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedStudent(null) }}>
          <section className="student-profile-drawer" role="dialog" aria-modal="true" aria-labelledby="student-profile-title">
            <header className="student-drawer-header">
              <div>
                <p className="section-kicker">STUDENT PROFILE</p>
                <button className="icon-button" onClick={() => setSelectedStudent(null)} aria-label="Close profile"><X size={19} /></button>
              </div>
              <div className="student-profile-identity">
                <span className="student-profile-avatar">{initials(selectedStudent.fullName)}</span>
                <h2 id="student-profile-title">{selectedStudent.fullName}</h2>
                <span className={`status-badge ${statusTone(selectedStudent.status)}`}><span />{selectedStudent.status}</span>
                <p>{selectedStudent.program} · {selectedStudent.year}</p>
              </div>
              <div className="student-profile-id"><span>Permanent student ID</span><strong>{selectedStudent.studentId}</strong><small>This identifier is read-only.</small></div>
            </header>
            <div className="student-profile-tabs" role="tablist" aria-label="Student profile sections">
              {(['Overview', 'Academic record', 'Activity'] as ProfileTab[]).map((tab) => (
                <button key={tab} role="tab" aria-selected={profileTab === tab} className={profileTab === tab ? 'is-active' : ''} onClick={() => setProfileTab(tab)}>{tab}</button>
              ))}
            </div>
            <div className="student-profile-content">
              {profileTab === 'Overview' && (
                <>
                  <h3>Programme details</h3>
                  <dl className="student-profile-details">
                    <div><dt>Faculty</dt><dd>{selectedStudent.faculty}</dd></div>
                    <div><dt>Programme</dt><dd>{selectedStudent.program}</dd></div>
                    <div><dt>Study year</dt><dd>{selectedStudent.year}</dd></div>
                    <div><dt>Admission date</dt><dd>{selectedStudent.admittedOn}</dd></div>
                  </dl>
                  <div className="student-profile-callout"><ShieldCheck size={17} /><span>Contact and document details will only appear after secure sign-in and permission checks are implemented.</span></div>
                </>
              )}
              {profileTab === 'Academic record' && (
                <div className="student-profile-placeholder"><GraduationCap size={25} /><h3>Academic history comes next</h3><p>Course enrolments, grades and transcripts will be connected after identity and authorization are in place.</p></div>
              )}
              {profileTab === 'Activity' && (
                <div className="student-activity-item"><span className="student-activity-dot" /><div><strong>Profile added to preview</strong><small>{selectedStudent.admittedOn} · Sample content only</small></div></div>
              )}
            </div>
            <footer className="student-drawer-footer"><ShieldCheck size={15} /> Private student data is not connected in this preview.</footer>
          </section>
        </div>
      )}
    </div>
  )
}
