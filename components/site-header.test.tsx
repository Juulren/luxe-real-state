import { render, screen } from '@testing-library/react'
import { SiteHeader } from './site-header'

describe('SiteHeader', () => {
  it('renders logo and navigation links', () => {
    render(<SiteHeader />)
    expect(screen.getByText(/LuxeEstate/i)).toBeInTheDocument()
    expect(screen.getByText(/buy/i)).toBeInTheDocument()
    expect(screen.getByText(/rent/i)).toBeInTheDocument()
    expect(screen.getByText(/sell/i)).toBeInTheDocument()
  })
})
