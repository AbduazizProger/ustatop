import { useEffect, useState } from 'react'
import { HashRouter } from 'react-router-dom'
import { loadServices } from './container'
import { AppRoutes } from './routes'
import { ServicesContext, type Services } from './services'

export function App() {
  const [services, setServices] = useState<Services | null>(null)
  useEffect(() => { void loadServices().then(setServices) }, [])
  if (!services) return null
  return (
    <ServicesContext.Provider value={services}>
      <HashRouter><AppRoutes /></HashRouter>
    </ServicesContext.Provider>
  )
}
