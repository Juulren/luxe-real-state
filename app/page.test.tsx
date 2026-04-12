import { render, screen } from '@testing-library/react'
import Home from './page'
import { fetchProperties } from '@/lib/user-actions'

// Mock the dependencies
jest.mock('@/lib/user-actions', () => ({
  fetchProperties: jest.fn(),
}))

jest.mock('@/components/site-header', () => ({
  SiteHeader: () => <div data-testid="site-header" />,
}))

jest.mock('@/components/hero-search', () => ({
  HeroSearch: () => <div data-testid="hero-search" />,
}))

jest.mock('@/components/property-grid', () => ({
  PropertyGrid: () => <div data-testid="property-grid" />,
}))

describe('Home Page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (fetchProperties as jest.Mock).mockResolvedValue([]);
  });

  it('renders the hero sanctuary heading', async () => {
    render(await Home())
    const heading = screen.getByRole('heading', { name: /find your sanctuary/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders featured collections heading', async () => {
    render(await Home())
    const heading = screen.getByRole('heading', { name: /featured collections/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders the hero search component', async () => {
    render(await Home())
    expect(screen.getByTestId('hero-search')).toBeInTheDocument()
  })
})
