import { render, screen } from '@testing-library/react'
import { UserNav } from './user-nav'
import { useSocialAuth } from '@/hooks/use-social-auth'

// Mock useSocialAuth
jest.mock('@/hooks/use-social-auth', () => ({
  useSocialAuth: jest.fn(),
}))

describe('UserNav', () => {
  beforeEach(() => {
    (useSocialAuth as jest.Mock).mockReturnValue({
      user: {
        email: 'test@example.com',
        user_metadata: {
          full_name: 'Test User',
        },
      },
      signOut: jest.fn(),
    })
  })

  it('renders user avatar button', () => {
    render(<UserNav />)
    // The component might have nested buttons due to trigger + button structure
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(0)
  })
})
