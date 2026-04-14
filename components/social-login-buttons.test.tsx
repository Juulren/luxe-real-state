import { render, screen, fireEvent } from '@testing-library/react'
import { SocialLoginButtons } from './social-login-buttons'
import { useSocialAuth } from '@/hooks/use-social-auth'

// Mock useSocialAuth
jest.mock('@/hooks/use-social-auth', () => ({
  useSocialAuth: jest.fn(),
}))

describe('SocialLoginButtons', () => {
  const mockSignIn = jest.fn()

  beforeEach(() => {
    (useSocialAuth as jest.Mock).mockReturnValue({
      signIn: mockSignIn,
      loading: null,
    })
  })

  it('renders only github login button', () => {
    render(<SocialLoginButtons />)
    expect(screen.queryByText(/continue with google/i)).not.toBeInTheDocument()
    expect(screen.getByText(/continue with github/i)).toBeInTheDocument()
    expect(screen.queryByText(/continue with linkedin/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/continue with facebook/i)).not.toBeInTheDocument()
  })

  it('calls signIn with correct provider when clicked', () => {
    render(<SocialLoginButtons />)
    const githubButton = screen.getByText(/continue with github/i)
    fireEvent.click(githubButton)
    expect(mockSignIn).toHaveBeenCalledWith('github')
  })

  it('disables buttons when loading', () => {
    (useSocialAuth as jest.Mock).mockReturnValue({
      signIn: mockSignIn,
      loading: 'github',
    })
    render(<SocialLoginButtons />)
    const buttons = screen.getAllByRole('button')
    buttons.forEach((button) => {
      expect(button).toBeDisabled()
    })
  })
})
