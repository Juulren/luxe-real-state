import { render, screen } from '@testing-library/react'
import { DashboardHeader } from './dashboard-header'

describe('DashboardHeader', () => {
  it('renders user information', () => {
    render(<DashboardHeader />)
    expect(screen.getByText(/Alex Rivera/i)).toBeInTheDocument()
    expect(screen.getByText(/Property Agent/i)).toBeInTheDocument()
  })

  it('contains notification and search icons', () => {
    render(<DashboardHeader />)
    // Notification bell icon is usually aria-hidden or has an aria-label
    expect(screen.getByRole('button', { name: /notifications/i })).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: /search/i })).toBeInTheDocument()
  })
})
