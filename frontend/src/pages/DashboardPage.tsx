import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  MoreHorizontal,
  Plus,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const metrics = [
  { label: 'Active students', value: '12,480', change: '+8.2%', icon: GraduationCap, tone: 'blue', note: 'vs. last semester' },
  { label: 'Teaching staff', value: '324', change: '+3.1%', icon: Users, tone: 'violet', note: 'across 6 faculties' },
  { label: 'Courses this semester', value: '186', change: '+12', icon: BookOpen, tone: 'orange', note: 'currently offered' },
  { label: 'Attendance average', value: '84.6%', change: '-1.4%', icon: ClipboardCheck, tone: 'green', note: 'vs. last month' },
]

const activity = [
  { initials: 'MK', name: 'Mira Krasniqi', action: 'published exam results for', subject: 'Database Systems', time: '10 min ago', tone: 'blue' },
  { initials: 'AG', name: 'Arta Gashi', action: 'requested an attendance correction in', subject: 'Constitutional Law', time: '42 min ago', tone: 'orange' },
  { initials: 'BL', name: 'Besnik Luma', action: 'updated the timetable for', subject: 'Faculty of Economics', time: '1 hour ago', tone: 'violet' },
]

const upcoming = [
  { day: '18', month: 'DEC', title: 'Midterm examination', detail: 'Database Systems · Room A-204', color: 'event-blue' },
  { day: '20', month: 'DEC', title: 'Assignment deadline', detail: 'Database design project', color: 'event-orange' },
  { day: '22', month: 'DEC', title: 'Faculty council meeting', detail: 'Main campus · Senate room', color: 'event-violet' },
]

const departments = [
  { name: 'Computer Science', value: '92%', color: 'bar-blue' },
  { name: 'Law', value: '86%', color: 'bar-orange' },
  { name: 'Economics', value: '79%', color: 'bar-violet' },
  { name: 'Education', value: '74%', color: 'bar-green' },
]

export default function DashboardPage() {
  return (
    <div className="page-enter">
      <div className="page-heading dashboard-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-mark" /> TUESDAY, 15 DECEMBER 2026</p>
          <h1>Welcome to your workspace <span className="wave" aria-hidden="true">✦</span></h1>
          <p className="page-subtitle">Here’s an overview of this university management preview.</p>
        </div>
        <div className="heading-actions">
          <button className="button button-secondary"><CalendarDays size={16} /> This semester <span className="chevron-down">⌄</span></button>
          <Link className="button button-primary" to="/portal/students"><Plus size={17} /> Add student</Link>
        </div>
      </div>

      <div className="metric-grid">
        {metrics.map(({ label, value, change, icon: Icon, tone, note }) => (
          <article className="metric-card" key={label}>
            <div className="metric-card-top">
              <span className={`metric-icon ${tone}`}><Icon size={19} strokeWidth={1.9} /></span>
              <button className="quiet-icon" aria-label={`More ${label} options`}><MoreHorizontal size={19} /></button>
            </div>
            <p className="metric-label">{label}</p>
            <div className="metric-value-row"><strong>{value}</strong><span className={`metric-change ${change.startsWith('-') ? 'down' : ''}`}>{change.startsWith('-') ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}{change}</span></div>
            <p className="metric-note">{note}</p>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="panel attendance-panel">
          <div className="panel-heading">
            <div><h2>Attendance overview</h2><p>Average student attendance across faculties</p></div>
            <button className="button button-small button-secondary">Last 6 months <span className="chevron-down">⌄</span></button>
          </div>
          <div className="chart-summary"><strong>84.6%</strong><span className="metric-change"><ArrowUpRight size={14} /> 4.8%</span><small>compared to previous period</small></div>
          <div className="chart-wrap" role="img" aria-label="Attendance trend from July to December">
            <div className="chart-y-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div>
            <div className="chart-plot">
              <div className="chart-grid-lines"><i /><i /><i /><i /></div>
              <svg className="attendance-chart" viewBox="0 0 640 190" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#3b75e8" stopOpacity=".17" /><stop offset="100%" stopColor="#3b75e8" stopOpacity="0" /></linearGradient></defs>
                <path d="M0 128 C44 122 48 94 102 105 S163 119 205 87 S271 91 307 71 S374 88 410 61 S468 78 513 43 S584 63 640 24 L640 190 L0 190 Z" fill="url(#chartFill)" />
                <path d="M0 128 C44 122 48 94 102 105 S163 119 205 87 S271 91 307 71 S374 88 410 61 S468 78 513 43 S584 63 640 24" fill="none" stroke="#3677e8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                <circle cx="640" cy="24" r="5" fill="#fff" stroke="#3677e8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="chart-x-labels"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
            </div>
          </div>
        </section>

        <section className="panel faculty-panel">
          <div className="panel-heading">
            <div><h2>Faculty attendance</h2><p>Current semester average</p></div>
            <Link className="panel-more" to="/portal/reports" aria-label="View attendance reports"><ArrowRight size={18} /></Link>
          </div>
          <div className="faculty-bars">
            {departments.map((department) => (
              <div className="faculty-bar-row" key={department.name}>
                <div className="faculty-bar-label"><span>{department.name}</span><strong>{department.value}</strong></div>
                <div className="faculty-bar-track"><span className={department.color} style={{ width: department.value }} /></div>
              </div>
            ))}
          </div>
          <Link className="text-link" to="/portal/reports">View all faculty reports <ArrowRight size={15} /></Link>
        </section>
      </div>

      <div className="dashboard-grid lower-grid">
        <section className="panel activity-panel">
          <div className="panel-heading">
            <div><h2>Recent activity</h2><p>Latest updates from your university</p></div>
            <button className="quiet-icon" aria-label="More activity options"><MoreHorizontal size={19} /></button>
          </div>
          <div className="activity-list">
            {activity.map((item) => (
              <div className="activity-row" key={item.name}>
                <span className={`avatar avatar-${item.tone}`}>{item.initials}</span>
                <div className="activity-copy"><p><strong>{item.name}</strong> {item.action} <b>{item.subject}</b></p><span>{item.time}</span></div>
                <button className="quiet-icon" aria-label={`More activity from ${item.name}`}><MoreHorizontal size={18} /></button>
              </div>
            ))}
          </div>
          <Link className="text-link activity-link" to="/portal/security">View activity log <ArrowRight size={15} /></Link>
        </section>

        <section className="panel upcoming-panel">
          <div className="panel-heading">
            <div><h2>Coming up</h2><p>Important dates and deadlines</p></div>
            <Link className="panel-more" to="/portal/calendar" aria-label="View academic calendar"><ArrowRight size={18} /></Link>
          </div>
          <div className="upcoming-list">
            {upcoming.map((event) => (
              <div className="upcoming-row" key={event.title}>
                <div className={`event-date ${event.color}`}><strong>{event.day}</strong><span>{event.month}</span></div>
                <div><strong>{event.title}</strong><span>{event.detail}</span></div>
                <ArrowRight size={16} className="event-arrow" />
              </div>
            ))}
          </div>
          <Link className="text-link" to="/portal/calendar">Open academic calendar <ArrowRight size={15} /></Link>
        </section>
      </div>
      <div className="preview-data-note"><ArrowDownRight size={15} /> Dashboard figures and names are sample preview content, not records read from the database.</div>
    </div>
  )
}
