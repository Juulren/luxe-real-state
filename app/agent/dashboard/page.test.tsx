import { render, screen } from '@testing-library/react'
import AgentDashboardPage from './page'

describe('AgentDashboardPage', () => {
  it('renders the agent dashboard heading', () => {
    render(<AgentDashboardPage />)
    const heading = screen.getByRole('heading', { name: /my properties/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders the dashboard sub-heading', () => {
    render(<AgentDashboardPage />)
    const subHeading = screen.getByText(/manage your portfolio and track performance/i)
    expect(subHeading).toBeInTheDocument()
  })
})
