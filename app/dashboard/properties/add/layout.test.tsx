import { render, screen } from '@testing-library/react'
import AddPropertyLayout from './layout'

describe('AddPropertyLayout', () => {
  it('renders the "Add New Property" heading', () => {
    render(
      <AddPropertyLayout>
        <div data-testid="children">Child Content</div>
      </AddPropertyLayout>
    )
    const heading = screen.getByRole('heading', { name: /add new property/i })
    expect(heading).toBeInTheDocument()
    expect(screen.getByTestId('children')).toBeInTheDocument()
  })

  it('renders the action buttons', () => {
    render(
      <AddPropertyLayout>
        <div>Child Content</div>
      </AddPropertyLayout>
    )
    expect(screen.getByRole('button', { name: /save property/i })).toBeInTheDocument()
  })
})
