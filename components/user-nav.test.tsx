import { render, screen } from '@testing-library/react'
import { UserNav } from './user-nav'

describe('UserNav', () => {
  it('renders user avatar button', () => {
    render(<UserNav />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })
})
