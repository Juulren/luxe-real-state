import { render, screen } from '@testing-library/react'
import { PropertyForm } from './property-form'

describe('PropertyForm', () => {
  it('renders all required fields', () => {
    render(<PropertyForm />)
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/location/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/property type/i)).toBeInTheDocument()
  })

  it('renders action buttons', () => {
    render(<PropertyForm />)
    expect(screen.getByRole('button', { name: /save property/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
  })
})
