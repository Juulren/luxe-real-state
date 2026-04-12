import { render, screen } from '@testing-library/react'
import { UserNav } from './user-nav'
import { useSocialAuth } from '@/hooks/use-social-auth'

// Mock dependencies
jest.mock('@/hooks/use-social-auth', () => ({
  useSocialAuth: jest.fn(),
}))

jest.mock('next/navigation', () => ({
  useRouter: jest.fn().mockReturnValue({
    push: jest.fn(),
    refresh: jest.fn(),
  }),
  usePathname: jest.fn(),
}))

describe('UserNav', () => {
  beforeEach(() => {
    (useSocialAuth as jest.Mock).mockReturnValue({
      user: { email: 'test@example.com' },
      signOut: jest.fn(),
    })
  })

  it('renders user avatar button', () => {
    render(<UserNav />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })
})
