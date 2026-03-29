import { render, screen, fireEvent } from '@testing-library/react'
import { DeleteUserDialog } from './delete-user-dialog'
import { User } from '@/lib/user-actions'

describe('DeleteUserDialog', () => {
    const user: User = {
        id: '1',
        full_name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
    };

    it('renders the confirmation message', () => {
        render(<DeleteUserDialog user={user} open={true} onOpenChange={() => {}} onConfirm={() => {}} />)
        expect(screen.getByText(/are you sure/i)).toBeInTheDocument()
        expect(screen.getByText(user.full_name)).toBeInTheDocument()
    })

    it('calls onConfirm when the delete button is clicked', () => {
        const onConfirm = jest.fn()
        render(<DeleteUserDialog user={user} open={true} onOpenChange={() => {}} onConfirm={onConfirm} />)
        
        const deleteButton = screen.getByRole('button', { name: /delete/i })
        fireEvent.click(deleteButton)
        
        expect(onConfirm).toHaveBeenCalledWith(user.id)
    })
})
