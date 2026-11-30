import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import Nosotros from './pages/Nosotros'
import Programas from './pages/Programas'
import Savean from './pages/Savean'
import Contacto from './pages/Contacto'
import PortalCreditos from './pages/PortalCreditos'
import Mantenimiento from './pages/Mantenimiento'
import ConsultarTramite from './pages/ConsultarTramite'
import { PortalCreditosProvider, usePortalCreditos } from './context/PortalCreditosContext'

const MANTENIMIENTO = false

function PortalCreditosRoute() {
  const { hayCreditos, cargando } = usePortalCreditos()
  if (cargando) return null
  return hayCreditos ? <PortalCreditos /> : <Navigate to="/" replace />
}

export default function App() {
  if (MANTENIMIENTO) return <Mantenimiento />

  return (
    <PortalCreditosProvider>
      <Router>
        <Navbar activeSection={null} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/programas" element={<Programas />} />
          <Route path="/savean" element={<Savean />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/portal-creditos" element={<PortalCreditosRoute />} />
          <Route path="/consultar" element={<ConsultarTramite />} />
        </Routes>
        <Footer />
        <WhatsAppButton />
      </Router>
    </PortalCreditosProvider>
  )
}