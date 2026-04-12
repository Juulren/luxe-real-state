import { render, screen } from '@testing-library/react'
import AgentDashboardPage from './page'
import * as userActions from '@/lib/user-actions'
import { mockProperties } from '@/lib/mock-data'

// Mock dependencies
jest.mock('@/lib/user-actions')
jest.mock('@/components/agent-stats', () => ({
  AgentStats: ({ stats }: any) => (
    <div className='grid gap-6 md:grid-cols-3'>
      <div>Total Listings: {stats.total}</div>
      <div>Active Status: {stats.active}</div>
      <div>Pending Deals: {stats.pending}</div>
    </div>
  )
}))

// Mock AgentPropertiesContent to be synchronous for testing
// This avoids complex Suspense/async issues in Jest
jest.mock('./page', () => {
  const actual = jest.requireActual('./page');
  return {
    ...actual,
    __esModule: true,
    // We only mock the inner component if we want to test the shell
    // but here it's easier to just mock the data fetching functions
  };
});

jest.mock('@/components/agent-property-management', () => ({
  AgentPropertyManagement: ({ properties }: any) => (
    <div data-testid="mock-property-management">
      {properties.map((p: any) => <div key={p.id}>{p.title} - ${p.price.toLocaleString()}</div>)}
    </div>
  )
}))

jest.mock('@/components/agent-dashboard-actions', () => ({
  AgentDashboardActions: () => <div data-testid="mock-dashboard-actions">Actions</div>
}))

describe('AgentDashboardPage', () => {
  const mockStats = {
    total: 24,
    active: 18,
    pending: 4,
  }

  const mockAgentProperties = {
    data: [mockProperties[0]],
    totalCount: 1,
  }

  beforeEach(() => {
    jest.clearAllMocks();
    (userActions.fetchDashboardStats as jest.Mock).mockResolvedValue(mockStats);
    (userActions.fetchAgentProperties as jest.Mock).mockResolvedValue(mockAgentProperties);
  });

  it('renders the agent dashboard heading', async () => {
    const searchParams = Promise.resolve({})
    const Page = await AgentDashboardPage({ searchParams })
    render(Page)
    
    const heading = screen.getByRole('heading', { name: /agent dashboard/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders stats', async () => {
    const searchParams = Promise.resolve({})
    const Page = await AgentDashboardPage({ searchParams })
    render(Page)
    
    expect(screen.getByText(/total listings: 24/i)).toBeInTheDocument()
  })
})
