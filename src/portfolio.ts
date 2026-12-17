import { createContext, useContext } from 'react'
import type { Portfolio } from './data/portfolio'

export const PortfolioContext = createContext<Portfolio | null>(null)

export function usePortfolio() {
  const data = useContext(PortfolioContext)
  if (!data) throw new Error('Missing portfolio provider')
  return data
}
