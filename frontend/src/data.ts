import {
  BarChart3,
  Bell,
  BookMarked,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  Settings,
  Shield,
  Users,
  type LucideIcon,
} from 'lucide-react'

export interface NavigationItem {
  label: string
  path: string
  icon: LucideIcon
}

export interface NavigationGroup {
  label: string
  items: NavigationItem[]
}

export interface ModuleDefinition {
  title: string
  subtitle: string
  action: string
  columns: string[]
  rows: Array<Record<string, string>>
}

export interface StudentRecord {
  id: string
  fullName: string
  studentId: string
  program: string
  faculty: string
  year: string
  status: string
  admittedOn: string
}

export const studentRecords: StudentRecord[] = [
  { id: 'student-0148', fullName: 'Arta Krasniqi', studentId: 'UPZ-26-0148', program: 'Software Engineering', faculty: 'Faculty of Computer Science', year: 'Year 2', status: 'Active', admittedOn: '22 Sep 2025' },
  { id: 'student-0321', fullName: 'Luan Berisha', studentId: 'UPZ-25-0321', program: 'Business Administration', faculty: 'Faculty of Economics', year: 'Year 3', status: 'Active', admittedOn: '23 Sep 2024' },
  { id: 'student-0076', fullName: 'Drita Gashi', studentId: 'UPZ-24-0076', program: 'Law', faculty: 'Faculty of Law', year: 'Year 3', status: 'On leave', admittedOn: '23 Sep 2024' },
  { id: 'student-0204', fullName: 'Besnik Hoxha', studentId: 'UPZ-26-0204', program: 'Environmental Sciences', faculty: 'Faculty of Life & Environmental Sciences', year: 'Year 1', status: 'Pending', admittedOn: '21 Sep 2026' },
  { id: 'student-0189', fullName: 'Elira Shala', studentId: 'UPZ-23-0189', program: 'English Language', faculty: 'Faculty of Philology', year: 'Year 4', status: 'Graduated', admittedOn: '25 Sep 2023' },
  { id: 'student-0257', fullName: 'Lira Gashi', studentId: 'UPZ-26-0257', program: 'Primary Education', faculty: 'Faculty of Education', year: 'Year 1', status: 'Active', admittedOn: '21 Sep 2026' },
  { id: 'student-0112', fullName: 'Blerim Shala', studentId: 'UPZ-25-0112', program: 'Computer Science', faculty: 'Faculty of Computer Science', year: 'Year 2', status: 'Active', admittedOn: '23 Sep 2024' },
  { id: 'student-0305', fullName: 'Nita Dervishi', studentId: 'UPZ-26-0305', program: 'Economics', faculty: 'Faculty of Economics', year: 'Year 1', status: 'Pending', admittedOn: '21 Sep 2026' },
]

export const navigationGroups: NavigationGroup[] = [
  {
    label: 'Workspace',
    items: [{ label: 'Overview', path: '/portal/dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Academic management',
    items: [
      { label: 'University structure', path: '/portal/structure', icon: Building2 },
      { label: 'Academic calendar', path: '/portal/calendar', icon: CalendarDays },
      { label: 'Students', path: '/portal/students', icon: GraduationCap },
      { label: 'Professors & staff', path: '/portal/staff', icon: Users },
      { label: 'Courses & offerings', path: '/portal/courses', icon: BookOpen },
    ],
  },
  {
    label: 'Campus & teaching',
    items: [
      { label: 'Timetables', path: '/portal/timetable', icon: CalendarDays },
      { label: 'Rooms & devices', path: '/portal/rooms', icon: MapPin },
      { label: 'Attendance & QR', path: '/portal/attendance', icon: ClipboardCheck },
      { label: 'Examinations', path: '/portal/exams', icon: ClipboardList },
      { label: 'Grades & transcripts', path: '/portal/grades', icon: BookMarked },
      { label: 'Assignments', path: '/portal/assignments', icon: FileText },
    ],
  },
  {
    label: 'Communication & oversight',
    items: [
      { label: 'Documents & archive', path: '/portal/documents', icon: FileText },
      { label: 'Announcements', path: '/portal/announcements', icon: Bell },
      { label: 'Reports & exports', path: '/portal/reports', icon: BarChart3 },
      { label: 'Security & audit', path: '/portal/security', icon: Shield },
      { label: 'Settings', path: '/portal/settings', icon: Settings },
    ],
  },
]

export const moduleDefinitions: Record<string, ModuleDefinition> = {
  structure: {
    title: 'University structure',
    subtitle: 'Manage faculties, departments and study programs while preserving their academic history.',
    action: 'Add organizational unit',
    columns: ['Name', 'Code', 'Type', 'Faculty', 'Status'],
    rows: [
      { Name: 'Faculty of Computer Science', Code: 'FCS', Type: 'Faculty', Faculty: 'University-wide', Status: 'Active' },
      { Name: 'Computer Engineering', Code: 'CE', Type: 'Department', Faculty: 'Computer Science', Status: 'Active' },
      { Name: 'Software Engineering', Code: 'BSE', Type: 'Study program', Faculty: 'Computer Science', Status: 'Active' },
      { Name: 'Faculty of Economics', Code: 'FE', Type: 'Faculty', Faculty: 'University-wide', Status: 'Active' },
      { Name: 'Faculty of Philology', Code: 'FPH', Type: 'Faculty', Faculty: 'University-wide', Status: 'Archived' },
    ],
  },
  calendar: {
    title: 'Academic calendar',
    subtitle: 'Plan academic years, semesters and important university dates.',
    action: 'Add academic period',
    columns: ['Period', 'Academic year', 'Start date', 'End date', 'Status'],
    rows: [
      { Period: 'Fall semester', 'Academic year': '2026 / 2027', 'Start date': '21 Sep 2026', 'End date': '30 Jan 2027', Status: 'Active' },
      { Period: 'Spring semester', 'Academic year': '2026 / 2027', 'Start date': '15 Feb 2027', 'End date': '25 Jun 2027', Status: 'Scheduled' },
      { Period: 'Fall semester', 'Academic year': '2025 / 2026', 'Start date': '22 Sep 2025', 'End date': '31 Jan 2026', Status: 'Archived' },
    ],
  },
  students: {
    title: 'Student registry',
    subtitle: 'View student profiles, program enrollment and current academic standing.',
    action: 'Add student',
    columns: ['Student', 'Student ID', 'Program', 'Year', 'Status'],
    rows: studentRecords.map(({ fullName, studentId, program, year, status }) => ({
      Student: fullName,
      'Student ID': studentId,
      Program: program,
      Year: year,
      Status: status,
    })),
  },
  staff: {
    title: 'Professors & staff',
    subtitle: 'Manage staff profiles, organizational assignments and teaching responsibilities.',
    action: 'Add staff member',
    columns: ['Name', 'Staff ID', 'Role', 'Department', 'Status'],
    rows: [
      { Name: 'Dr. Arben Kelmendi', 'Staff ID': 'ST-0042', Role: 'Professor', Department: 'Computer Engineering', Status: 'Active' },
      { Name: 'Prof. Mira Luma', 'Staff ID': 'ST-0018', Role: 'Professor', Department: 'Faculty of Law', Status: 'Active' },
      { Name: 'Gentiana Dervishi', 'Staff ID': 'ST-0093', Role: 'Faculty administrator', Department: 'Faculty of Economics', Status: 'Active' },
      { Name: 'Ilir Morina', 'Staff ID': 'ST-0110', Role: 'Exam officer', Department: 'Academic services', Status: 'On leave' },
    ],
  },
  courses: {
    title: 'Courses & offerings',
    subtitle: 'Keep the course catalog separate from each year-specific teaching offering.',
    action: 'Create course offering',
    columns: ['Course', 'Code', 'Credits', 'Program', 'Offering'],
    rows: [
      { Course: 'Database Systems', Code: 'CS204', Credits: '6 ECTS', Program: 'Software Engineering', Offering: '2026 / 2027 · Fall' },
      { Course: 'Data Structures', Code: 'CS202', Credits: '6 ECTS', Program: 'Computer Science', Offering: '2026 / 2027 · Fall' },
      { Course: 'Principles of Economics', Code: 'ECO101', Credits: '5 ECTS', Program: 'Business Administration', Offering: '2026 / 2027 · Fall' },
      { Course: 'Constitutional Law', Code: 'LAW210', Credits: '6 ECTS', Program: 'Law', Offering: '2026 / 2027 · Fall' },
    ],
  },
  timetable: {
    title: 'Timetables',
    subtitle: 'Review the weekly schedule and identify room, professor and group conflicts.',
    action: 'Add schedule entry',
    columns: ['Course', 'Day', 'Time', 'Room', 'Professor', 'Status'],
    rows: [
      { Course: 'Database Systems', Day: 'Monday', Time: '09:00 – 10:30', Room: 'A-204', Professor: 'Dr. Kelmendi', Status: 'Published' },
      { Course: 'Data Structures', Day: 'Monday', Time: '11:00 – 12:30', Room: 'B-102', Professor: 'Prof. Luma', Status: 'Published' },
      { Course: 'Principles of Economics', Day: 'Tuesday', Time: '10:00 – 11:30', Room: 'C-301', Professor: 'Dr. Hyseni', Status: 'Draft' },
      { Course: 'Constitutional Law', Day: 'Wednesday', Time: '13:00 – 14:30', Room: 'A-110', Professor: 'Prof. Gashi', Status: 'Published' },
    ],
  },
  rooms: {
    title: 'Rooms & classroom devices',
    subtitle: 'Manage campus locations, room availability and registered classroom displays.',
    action: 'Add room or device',
    columns: ['Room', 'Building / floor', 'Capacity', 'Equipment', 'Device', 'Status'],
    rows: [
      { Room: 'A-204', 'Building / floor': 'Main campus · 2', Capacity: '48', Equipment: 'Projector, accessible', Device: 'Kiosk online', Status: 'Available' },
      { Room: 'B-102', 'Building / floor': 'North wing · 1', Capacity: '32', Equipment: 'Smart display', Device: 'Kiosk online', Status: 'In use' },
      { Room: 'C-301', 'Building / floor': 'Science block · 3', Capacity: '64', Equipment: 'Lab computers', Device: 'Not paired', Status: 'Available' },
      { Room: 'A-110', 'Building / floor': 'Main campus · 1', Capacity: '80', Equipment: 'Projector, audio', Device: 'Kiosk offline', Status: 'Maintenance' },
    ],
  },
  attendance: {
    title: 'Attendance & QR sessions',
    subtitle: 'Review class sessions, attendance status and correction requests.',
    action: 'Start attendance session',
    columns: ['Course / group', 'Professor', 'Room', 'Started', 'Present', 'Session'],
    rows: [
      { 'Course / group': 'Database Systems · Group A', Professor: 'Dr. Kelmendi', Room: 'A-204', Started: '09:02', Present: '34 / 38', Session: 'Active' },
      { 'Course / group': 'Data Structures · Group B', Professor: 'Prof. Luma', Room: 'B-102', Started: '11:04', Present: '27 / 31', Session: 'Active' },
      { 'Course / group': 'Introduction to Law · Group A', Professor: 'Prof. Gashi', Room: 'A-110', Started: '08:58', Present: '41 / 45', Session: 'Completed' },
      { 'Course / group': 'Business Statistics · Group C', Professor: 'Dr. Hyseni', Room: 'C-301', Started: 'Yesterday', Present: '—', Session: 'Review requested' },
    ],
  },
  exams: {
    title: 'Examinations',
    subtitle: 'Schedule exam sessions, manage registrations and monitor room capacity.',
    action: 'Schedule examination',
    columns: ['Examination', 'Course', 'Date & time', 'Room', 'Candidates', 'Status'],
    rows: [
      { Examination: 'Midterm · Fall', Course: 'Database Systems', 'Date & time': '18 Dec · 09:00', Room: 'A-204', Candidates: '38', Status: 'Scheduled' },
      { Examination: 'Final · Fall', Course: 'Data Structures', 'Date & time': '12 Jan · 11:00', Room: 'B-102', Candidates: '31', Status: 'Registration open' },
      { Examination: 'Midterm · Fall', Course: 'Principles of Economics', 'Date & time': '19 Dec · 10:00', Room: 'C-301', Candidates: '56', Status: 'Scheduled' },
    ],
  },
  grades: {
    title: 'Grades & academic records',
    subtitle: 'Manage assessment results with reasoned changes and a complete revision history.',
    action: 'Enter results',
    columns: ['Student', 'Course', 'Assessment', 'Result', 'Published', 'Status'],
    rows: [
      { Student: 'Arta Krasniqi', Course: 'Database Systems', Assessment: 'Lab 03', Result: '18 / 20', Published: '12 Dec 2026', Status: 'Published' },
      { Student: 'Luan Berisha', Course: 'Business Statistics', Assessment: 'Midterm', Result: '82 / 100', Published: '10 Dec 2026', Status: 'Published' },
      { Student: 'Drita Gashi', Course: 'Constitutional Law', Assessment: 'Essay', Result: '—', Published: '—', Status: 'Draft' },
      { Student: 'Besnik Hoxha', Course: 'Environmental Science', Assessment: 'Quiz 02', Result: '14 / 20', Published: '—', Status: 'Awaiting approval' },
    ],
  },
  assignments: {
    title: 'Assignments & submissions',
    subtitle: 'Create coursework, track due dates and review student submissions.',
    action: 'Create assignment',
    columns: ['Assignment', 'Course', 'Due date', 'Submissions', 'Grading', 'Status'],
    rows: [
      { Assignment: 'Database design project', Course: 'Database Systems', 'Due date': '20 Dec 2026', Submissions: '28 / 38', Grading: '14 to review', Status: 'Open' },
      { Assignment: 'Algorithms problem set', Course: 'Data Structures', 'Due date': '22 Dec 2026', Submissions: '24 / 31', Grading: 'All reviewed', Status: 'Open' },
      { Assignment: 'Case study: public finance', Course: 'Principles of Economics', 'Due date': '08 Dec 2026', Submissions: '54 / 56', Grading: 'In progress', Status: 'Overdue' },
    ],
  },
  documents: {
    title: 'Documents & archive',
    subtitle: 'Keep student and institutional files private, versioned and access-controlled.',
    action: 'Upload document',
    columns: ['Document', 'Category', 'Owner', 'Updated', 'Access', 'Status'],
    rows: [
      { Document: 'Academic transcript · 2026', Category: 'Student record', Owner: 'Arta Krasniqi', Updated: '12 Dec 2026', Access: 'Authorized users', Status: 'Verified' },
      { Document: 'Curriculum · Software Engineering', Category: 'Curriculum', Owner: 'Faculty of CS', Updated: '05 Dec 2026', Access: 'Faculty staff', Status: 'Current' },
      { Document: 'Faculty council decision 18/26', Category: 'Official decision', Owner: 'Academic services', Updated: '29 Nov 2026', Access: 'Restricted', Status: 'Archived' },
    ],
  },
  announcements: {
    title: 'Announcements & notifications',
    subtitle: 'Publish the right information to university, faculty, program or course audiences.',
    action: 'Create announcement',
    columns: ['Announcement', 'Audience', 'Published', 'Expires', 'Channel', 'Status'],
    rows: [
      { Announcement: 'Winter examination registration is open', Audience: 'All students', Published: '12 Dec 2026', Expires: '20 Dec 2026', Channel: 'Portal, email', Status: 'Published' },
      { Announcement: 'Library hours during the holidays', Audience: 'University-wide', Published: '10 Dec 2026', Expires: '05 Jan 2027', Channel: 'Portal', Status: 'Published' },
      { Announcement: 'Database Systems room update', Audience: 'Course group A', Published: '09 Dec 2026', Expires: '18 Dec 2026', Channel: 'Portal, push', Status: 'Scheduled' },
    ],
  },
  reports: {
    title: 'Reports & exports',
    subtitle: 'Build scoped reports for enrollment, attendance, exams and academic progress.',
    action: 'Create report',
    columns: ['Report', 'Module', 'Period', 'Scope', 'Last generated', 'Format'],
    rows: [
      { Report: 'Semester enrollment summary', Module: 'Enrollment', Period: 'Fall 2026', Scope: 'University-wide', 'Last generated': 'Today, 08:15', Format: 'Excel' },
      { Report: 'Attendance by course', Module: 'Attendance', Period: '01–15 Dec 2026', Scope: 'Faculty of CS', 'Last generated': 'Yesterday', Format: 'PDF' },
      { Report: 'Examination registrations', Module: 'Examinations', Period: 'Winter 2026', Scope: 'All faculties', 'Last generated': '11 Dec 2026', Format: 'CSV' },
    ],
  },
  security: {
    title: 'Security & audit',
    subtitle: 'Review sensitive activity, access changes and the audit trail for academic records.',
    action: 'Review audit activity',
    columns: ['Activity', 'Actor', 'Area', 'Date & time', 'Severity', 'Result'],
    rows: [
      { Activity: 'Role assignment updated', Actor: 'University administrator', Area: 'User access', 'Date & time': 'Today · 09:24', Severity: 'Information', Result: 'Completed' },
      { Activity: 'Grade correction requested', Actor: 'Course professor', Area: 'Academic records', 'Date & time': 'Today · 08:46', Severity: 'Review', Result: 'Awaiting approval' },
      { Activity: 'QR device heartbeat missed', Actor: 'Room A-110 display', Area: 'Classroom devices', 'Date & time': 'Yesterday · 17:20', Severity: 'Warning', Result: 'Investigate' },
    ],
  },
  settings: {
    title: 'System settings',
    subtitle: 'Review institution preferences, role access and operational defaults.',
    action: 'Edit settings',
    columns: ['Setting', 'Area', 'Current value', 'Last updated', 'Status'],
    rows: [
      { Setting: 'Institution profile', Area: 'Public website', 'Current value': 'Preview content', 'Last updated': 'Not configured', Status: 'Needs review' },
      { Setting: 'Academic year', Area: 'Academic calendar', 'Current value': '2026 / 2027', 'Last updated': '15 Dec 2026', Status: 'Active' },
      { Setting: 'QR token lifetime', Area: 'Attendance', 'Current value': 'Policy to be approved', 'Last updated': 'Not configured', Status: 'Needs review' },
      { Setting: 'Session timeout', Area: 'Security', 'Current value': '30 minutes', 'Last updated': 'Default', Status: 'Preview' },
    ],
  },
}

export const statusTone = (status: string): string => {
  const value = status.toLowerCase()
  if (value.includes('active') || value.includes('published') || value.includes('verified') || value.includes('available') || value.includes('completed') || value.includes('current')) return 'positive'
  if (value.includes('draft') || value.includes('pending') || value.includes('review') || value.includes('scheduled') || value.includes('open') || value.includes('in use')) return 'warning'
  if (value.includes('offline') || value.includes('maintenance') || value.includes('archived') || value.includes('overdue') || value.includes('leave')) return 'muted'
  return 'neutral'
}
