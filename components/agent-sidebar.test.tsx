import { render, screen } from '@testing-library/react'
import { AgentSidebar } from './agent-sidebar'

describe('AgentSidebar', () => {
  it('renders navigation links', () => {
    render(<AgentSidebar />)
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
    expect(screen.getByText(/listings/i)).toBeInTheDocument()
    expect(screen.getByText(/tenants/i)).toBeInTheDocument()
    expect(screen.getByText(/finance/i)).toBeInTheDocument()
  })

  it('renders the LuxeEstate logo', () => {
    render(<AgentSidebar />)
    expect(screen.getByText(/LuxeEstate/i)).toBeInTheDocument()
  })
})
