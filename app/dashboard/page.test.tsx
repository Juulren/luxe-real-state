import { render, screen } from '@testing-library/react'
import DashboardPage from './page'

describe('DashboardPage', () => {
  it('renders the dashboard heading', () => {
    render(<DashboardPage />)
    const heading = screen.getByRole('heading', { name: /property management dashboard/i })
    expect(heading).toBeInTheDocument()
  })

  it('contains the basic layout shell', () => {
    render(<DashboardPage />)
    const sidebar = screen.getByRole('navigation', { name: /sidebar/i })
    const mainContent = screen.getByRole('main')
    expect(sidebar).toBeInTheDocument()
    expect(mainContent).toBeInTheDocument()
  })
})
