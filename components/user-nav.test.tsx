import { render, screen, fireEvent } from '@testing-library/react'
import { UserNav } from './user-nav'

describe('UserNav', () => {
  it('renders user avatar button', () => {
    render(<UserNav />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('contains a profile link', () => {
    render(<UserNav />)
    const trigger = screen.getByRole('button')
    fireEvent.click(trigger)
    
    const profileItem = screen.getByText(/profile/i)
    const profileLink = profileItem.closest('a')
    expect(profileLink).toHaveAttribute('href', '/profile')
  })
})
