import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { PortfolioContext } from './portfolio'
import type { Portfolio } from './data/portfolio'

async function loadPortfolio(): Promise<Portfolio> {
  if (import.meta.env.MODE !== 'pages') {
    try {
      const response = await fetch('/api/portfolio', { signal: AbortSignal.timeout(5000) })
      if (response.ok) return await response.json()
    } catch {
      // A static copy keeps the site usable during a database or network outage.
    }
    console.warn('Using the bundled portfolio snapshot.')
  }
  return (await import('./data/portfolio')).seed
}

const root = createRoot(document.getElementById('root')!)
root.render(<p className="loading" role="status">Loading portfolio…</p>)
void loadPortfolio().then(portfolio => {
  root.render(
    <StrictMode>
      <PortfolioContext.Provider value={portfolio}>
        <App />
      </PortfolioContext.Provider>
    </StrictMode>,
  )
})
