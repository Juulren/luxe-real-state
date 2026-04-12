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

  it('renders all social login buttons', () => {
    render(<SocialLoginButtons />)
    expect(screen.getByText(/continue with google/i)).toBeInTheDocument()
    expect(screen.getByText(/continue with github/i)).toBeInTheDocument()
    expect(screen.getByText(/continue with linkedin/i)).toBeInTheDocument()
    expect(screen.getByText(/continue with facebook/i)).toBeInTheDocument()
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
      loading: 'google',
    })
    render(<SocialLoginButtons />)
    const buttons = screen.getAllByRole('button')
    buttons.forEach((button) => {
      expect(button).toBeDisabled()
    })
  })
})
