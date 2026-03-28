import { render, screen } from '@testing-library/react'
import { UserCard } from './user-card'
import { User } from '@/lib/user-actions'

describe('UserCard', () => {
    const user: User = {
        id: '1',
        full_name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
        avatar_url: 'https://example.com/avatar.jpg',
        created_at: '2026-03-28T12:00:00Z',
    };

    it('renders user details', () => {
        render(<UserCard user={user} />)
        expect(screen.getByText(user.full_name)).toBeInTheDocument()
        expect(screen.getByText(user.email)).toBeInTheDocument()
        expect(screen.getByText(user.role)).toBeInTheDocument()
    })

    it('renders placeholder actions', () => {
        render(<UserCard user={user} />)
        expect(screen.getByRole('button', { name: /view/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument()
    })
})
