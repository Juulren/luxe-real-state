import { render, screen } from '@testing-library/react'
import DashboardLayout from './layout'

describe('DashboardLayout', () => {
  it('renders sidebar, header and children', () => {
    render(
      <DashboardLayout>
        <div data-testid="test-child">Test Child</div>
      </DashboardLayout>
    )
    
    expect(screen.getByRole('navigation', { name: /sidebar/i })).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument() // header
    expect(screen.getByTestId('test-child')).toBeInTheDocument()
  })
})
