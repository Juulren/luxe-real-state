import { render, screen } from '@testing-library/react'
import { SummaryStats } from './summary-stats'

// Mock the mock-data to ensure consistent values
jest.mock('@/lib/mock-data', () => ({
  mockProperties: Array(25).fill({ status: 'For Sale', price: 1000000 }),
  mockInquiries: Array(3).fill({ status: 'New' }),
}))

describe('SummaryStats', () => {
  it('renders summary statistics cards', () => {
    render(<SummaryStats />)
    expect(screen.getByText(/total listings/i)).toBeInTheDocument()
    expect(screen.getByText(/new inquiries/i)).toBeInTheDocument()
    expect(screen.getByText(/portfolio value/i)).toBeInTheDocument()
  })

  it('renders mock values', () => {
    render(<SummaryStats />)
    // Check for the numbers
    expect(screen.getByText('25')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    // Formatting might be different depending on environment, use a partial match or regex
    expect(screen.getByText(/\$25,000,000/)).toBeInTheDocument()
  })
})
