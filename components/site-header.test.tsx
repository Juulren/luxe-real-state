import { render, screen } from '@testing-library/react'
import { SiteHeader } from './site-header'
import { usePathname, useSearchParams } from 'next/navigation'
import { useSocialAuth } from '@/hooks/use-social-auth'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  useSearchParams: jest.fn(() => ({ get: jest.fn() })),
}))

// Mock useSocialAuth
jest.mock('@/hooks/use-social-auth', () => ({
  useSocialAuth: jest.fn(),
}))

describe('SiteHeader', () => {
  beforeEach(() => {
    (usePathname as jest.Mock).mockReturnValue('/')
    ;(useSocialAuth as jest.Mock).mockReturnValue({ user: null })
  })

  it('renders the logo and main navigation links', () => {
    render(<SiteHeader />)
    expect(screen.getByText('LuxeEstate')).toBeInTheDocument()
    expect(screen.getByText('Buy')).toBeInTheDocument()
    expect(screen.getByText('Rent')).toBeInTheDocument()
    expect(screen.getByText('Sell')).toBeInTheDocument()
    expect(screen.getByText('Saved Homes')).toBeInTheDocument()
  })
})
