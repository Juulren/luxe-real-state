import { render, screen } from '@testing-library/react'
import AgentDashboardPage from './page'
import { fetchDashboardStats, fetchAgentProperties } from '../../../lib/user-actions'

// Mock the user actions
jest.mock('../../../lib/user-actions', () => ({
  fetchDashboardStats: jest.fn(),
  fetchAgentProperties: jest.fn()
}))

// Mock components
jest.mock('../../../components/agent-property-management', () => ({
  AgentPropertyManagement: ({ properties }: { properties: { id: string, title: string, price: number }[] }) => (
    <div data-testid="mock-property-management">
      {properties.map((p) => (
        <div key={p.id}>
          {p.title} - ${p.price.toLocaleString()}
        </div>
      ))}
    </div>
  )
}))

jest.mock('../../../components/agent-dashboard-actions', () => ({
  AgentDashboardActions: () => <div data-testid="mock-dashboard-actions">Actions</div>
}))

describe('AgentDashboardPage', () => {
  const mockStats = {
    total: 24,
    active: 18,
    pending: 4
  }

  const mockProperties = [
    {
      id: '1',
      title: 'The Glass Pavilion',
      price: 5250000,
      location: 'Beverly Hills, California',
      beds: 5,
      baths: 4.5,
      area: 4200,
      images: ['/img1.jpg'],
      status: 'Active',
      badge: 'Exclusive',
      type: 'House',
      description: 'Desc 1',
      amenities: ['Pool']
    }
  ]

  beforeEach(() => {
    (fetchDashboardStats as jest.Mock).mockResolvedValue(mockStats);
    (fetchAgentProperties as jest.Mock).mockResolvedValue({ data: mockProperties, totalCount: 1 })
  })

  it('renders the agent dashboard heading', async () => {
    const Page = await AgentDashboardPage({ searchParams: Promise.resolve({}) })
    render(Page)
    const heading = screen.getByRole('heading', { name: /my properties/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders stats with fetched data', async () => {
    const Page = await AgentDashboardPage({ searchParams: Promise.resolve({}) })
    render(Page)
    expect(screen.getByText('24')).toBeInTheDocument()
    expect(screen.getByText('18')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
  })

  it('calls fetchAgentProperties with filters from searchParams', async () => {
    const searchParams = Promise.resolve({ location: 'Miami', beds: '3' })
    const Page = await AgentDashboardPage({ searchParams })
    render(Page)
    
    expect(fetchAgentProperties).toHaveBeenCalledWith(expect.objectContaining({
      filters: expect.objectContaining({
        location: 'Miami',
        beds: 3
      })
    }))
  })
});
