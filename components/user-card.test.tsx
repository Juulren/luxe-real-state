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

    it('calls onViewProfile when the view button is clicked', () => {
        const onViewProfile = jest.fn()
        render(<UserCard user={user} onViewProfile={onViewProfile} />)
        
        const viewButton = screen.getByRole('button', { name: /view/i })
        viewButton.click()
        
        expect(onViewProfile).toHaveBeenCalledWith(user.id)
    })

    it('calls onEditUser when the edit button is clicked', () => {
        const onEditUser = jest.fn()
        render(<UserCard user={user} onEditUser={onEditUser} />)
        
        const editButton = screen.getByRole('button', { name: /edit/i })
        editButton.click()
        
        expect(onEditUser).toHaveBeenCalledWith(user.id)
    })

    it('calls onDeleteUser when the delete button is clicked', () => {
        const onDeleteUser = jest.fn()
        render(<UserCard user={user} onDeleteUser={onDeleteUser} />)
        
        const deleteButton = screen.getByRole('button', { name: /delete/i })
        deleteButton.click()
        
        expect(onDeleteUser).toHaveBeenCalledWith(user.id)
    })
})
