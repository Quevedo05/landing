import { createContext, useContext, useState, useEffect } from 'react'
import { getFormulariosActivos, getCreditosPublicos } from '../services/formularios.service.js'

const PortalCreditosCtx = createContext({ hayCreditos: false, cargando: true })

export function PortalCreditosProvider({ children }) {
  const [hayCreditos, setHayCreditos] = useState(false)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    Promise.all([getFormulariosActivos(), getCreditosPublicos()])
      .then(([forms, creditos]) => setHayCreditos(forms.length > 0 || creditos.length > 0))
      .catch(() => setHayCreditos(false))
      .finally(() => setCargando(false))
  }, [])

  return (
    <PortalCreditosCtx.Provider value={{ hayCreditos, cargando }}>
      {children}
    </PortalCreditosCtx.Provider>
  )
}

export function usePortalCreditos() {
  return useContext(PortalCreditosCtx)
}