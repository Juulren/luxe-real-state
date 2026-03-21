import { render, screen } from '@testing-library/react'
import { DashboardLoading } from './dashboard-loading'

describe('DashboardLoading', () => {
  it('renders skeleton loaders', () => {
    const { container } = render(<DashboardLoading />)
    // Checking for presence of skeleton classes
    const skeletons = container.querySelectorAll('.animate-pulse')
    expect(skeletons.length).toBeGreaterThan(10)
  })
})
