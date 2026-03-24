import { render, screen } from '@testing-library/react'
import AddPropertyPage from './page'

describe('AddPropertyPage', () => {
  it('renders the basic information section', () => {
    render(<AddPropertyPage />)
    const section = screen.getByRole('heading', { name: /basic information/i })
    expect(section).toBeInTheDocument()
  })
})
