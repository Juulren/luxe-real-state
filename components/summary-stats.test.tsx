import { render, screen } from '@testing-library/react'
import { SummaryStats } from './summary-stats'

describe('SummaryStats', () => {
  it('renders stats with correct labels', () => {
    render(<SummaryStats />)
    expect(screen.getByText(/total listings/i)).toBeInTheDocument()
    expect(screen.getByText(/active inquiries/i)).toBeInTheDocument()
    expect(screen.getByText(/total value/i)).toBeInTheDocument()
  })

  it('renders mock values', () => {
    render(<SummaryStats />)
    // These values should match the mock data or be derived from it
    expect(screen.getByText('25')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })
})
