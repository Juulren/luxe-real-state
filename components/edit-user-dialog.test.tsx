import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { EditUserDialog } from './edit-user-dialog'
import { User } from '@/lib/user-actions'

describe('EditUserDialog', () => {
    const user: User = {
        id: '1',
        full_name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
    };

    it('renders the form with user data', () => {
        render(<EditUserDialog user={user} open={true} onOpenChange={() => {}} onSave={() => {}} />)
        expect(screen.getByLabelText(/full name/i)).toHaveValue(user.full_name)
        expect(screen.getByLabelText(/email/i)).toHaveValue(user.email)
    })

    it('calls onSave with updated data when submitted', async () => {
        const onSave = jest.fn()
        render(<EditUserDialog user={user} open={true} onOpenChange={() => {}} onSave={onSave} />)
        
        const nameInput = screen.getByLabelText(/full name/i)
        fireEvent.change(nameInput, { target: { value: 'Jane Doe' } })
        
        const saveButton = screen.getByRole('button', { name: /save/i })
        fireEvent.click(saveButton)
        
        await waitFor(() => {
            expect(onSave).toHaveBeenCalledWith({
                ...user,
                full_name: 'Jane Doe',
            })
        })
    })
})
