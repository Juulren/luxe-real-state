import { render, screen } from '@testing-library/react'
import Home from './page'

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(() => ({
    replace: jest.fn(),
  })),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
  usePathname: jest.fn(() => '/'),
}));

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

  it('renders the hero search component', () => {
    render(<Home />)
    expect(screen.getByPlaceholderText(/search by city/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /filters/i })).toBeInTheDocument()
  })
})
