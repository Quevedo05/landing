import { createContext, useContext, useState, useEffect } from 'react'
import { getFormulariosActivos } from '../services/formularios.service.js'

const PortalCreditosCtx = createContext({ hayCreditos: false, cargando: true })

export function PortalCreditosProvider({ children }) {
  const [hayCreditos, setHayCreditos] = useState(false)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    getFormulariosActivos()
      .then(datos => setHayCreditos(datos.length > 0))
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