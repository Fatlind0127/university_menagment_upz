import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import PortalLayout from './components/PortalLayout'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import ModulePage from './pages/ModulePage'
import PublicSite from './pages/PublicSite'
import StudentRegistryPage from './pages/StudentRegistryPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicSite page="home" />} />
      <Route path="/faculties" element={<PublicSite page="faculties" />} />
      <Route path="/admissions" element={<PublicSite page="admissions" />} />
      <Route path="/news" element={<PublicSite page="news" />} />
      <Route path="/contact" element={<PublicSite page="contact" />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/portal" element={<PortalLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="students" element={<StudentRegistryPage />} />
        <Route path=":moduleId" element={<ModulePage />} />
      </Route>
      <Route path="*" element={<PublicSite page="home" />} />
    </Routes>
  )
}
