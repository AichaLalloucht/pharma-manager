import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import MedicamentsPage from './pages/MedicamentsPage'
import VentesPage from './pages/VentesPage'
import CategoriesPage from './pages/CategoriesPage'
import Layout from './components/common/Layout'

function Guard({ children }) {
  return localStorage.getItem('pharma_auth') ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Guard><Layout /></Guard>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard"   element={<DashboardPage />} />
          <Route path="medicaments" element={<MedicamentsPage />} />
          <Route path="ventes"      element={<VentesPage />} />
          <Route path="categories"  element={<CategoriesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
