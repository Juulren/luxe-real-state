import { render, screen } from '@testing-library/react'
import { UserDirectory } from './user-directory'
import { User } from '@/lib/user-actions'

describe('UserDirectory', () => {
    const users: User[] = [
        { id: '1', full_name: 'John Doe', email: 'john@example.com', role: 'Admin' },
        { id: '2', full_name: 'Jane Smith', email: 'jane@example.com', role: 'Agent' },
    ];

    it('renders a list of user cards', () => {
        render(<UserDirectory users={users} />)
        expect(screen.getByText('John Doe')).toBeInTheDocument()
        expect(screen.getByText('Jane Smith')).toBeInTheDocument()
        expect(screen.getByText('john@example.com')).toBeInTheDocument()
        expect(screen.getByText('jane@example.com')).toBeInTheDocument()
    })

    it('renders empty state when no users', () => {
        render(<UserDirectory users={[]} />)
        expect(screen.getByText(/no users found/i)).toBeInTheDocument()
    })

    it('renders loading skeletons when loading', () => {
        render(<UserDirectory users={[]} loading={true} />)
        const skeletons = screen.getAllByTestId('user-skeleton')
        expect(skeletons.length).toBeGreaterThan(0)
    })

    it('renders error message when error occurs', () => {
        const errorMessage = 'Failed to fetch users'
        render(<UserDirectory users={[]} error={errorMessage} />)
        expect(screen.getByText(errorMessage)).toBeInTheDocument()
    })
})
