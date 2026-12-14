import { useEffect, useState } from 'react'
import { HashRouter } from 'react-router-dom'
import { hydrate } from './container'
import { AppRoutes } from './routes'

export function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => { void hydrate().then(() => setReady(true)) }, [])
  if (!ready) return null
  return <HashRouter><AppRoutes /></HashRouter>
}
