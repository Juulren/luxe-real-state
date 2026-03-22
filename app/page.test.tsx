import { render, screen } from '@testing-library/react'
import Home from './page'

describe('Home Page', () => {
  it('renders the hero sanctuary heading', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { name: /find your sanctuary/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders featured collections heading', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { name: /featured collections/i })
    expect(heading).toBeInTheDocument()
  })
})
