import { render, screen } from '@testing-library/react'
import AgentDashboardPage from './page'
import { fetchDashboardStats } from '../../../lib/user-actions'

// Mock the user actions
jest.mock('../../../lib/user-actions', () => ({
  fetchDashboardStats: jest.fn()
}))

describe('AgentDashboardPage', () => {
  const mockStats = {
    total: 24,
    active: 18,
    pending: 4
  }

  beforeEach(() => {
    (fetchDashboardStats as jest.Mock).mockResolvedValue(mockStats)
  })

  it('renders the agent dashboard heading', async () => {
    const Page = await AgentDashboardPage()
    render(Page)
    const heading = screen.getByRole('heading', { name: /my properties/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders the dashboard sub-heading', async () => {
    const Page = await AgentDashboardPage()
    render(Page)
    const subHeading = screen.getByText(/manage your portfolio and track performance/i)
    expect(subHeading).toBeInTheDocument()
  })

  it('renders stats with fetched data', async () => {
    const Page = await AgentDashboardPage()
    render(Page)
    expect(screen.getByText('24')).toBeInTheDocument()
    expect(screen.getByText('18')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
  })
})
