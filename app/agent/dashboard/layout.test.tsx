import { render, screen } from '@testing-library/react'
import AgentDashboardLayout from './layout'

// Mock the components used in the layout
jest.mock('../../../components/agent-sidebar', () => ({
  AgentSidebar: () => <div data-testid="agent-sidebar">Agent Sidebar</div>
}))
jest.mock('../../../components/dashboard-header', () => ({
  DashboardHeader: () => <div data-testid="dashboard-header">Dashboard Header</div>
}))

describe('AgentDashboardLayout', () => {
  it('renders children and layout components', () => {
    render(
      <AgentDashboardLayout>
        <div data-testid="child-content">Dashboard Content</div>
      </AgentDashboardLayout>
    )
    
    expect(screen.getByTestId('agent-sidebar')).toBeInTheDocument()
    expect(screen.getByTestId('dashboard-header')).toBeInTheDocument()
    expect(screen.getByTestId('child-content')).toBeInTheDocument()
  })
})
