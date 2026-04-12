import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ProfileEditDialog } from './profile-edit-dialog';
import { User, updateUser } from '@/lib/user-actions';

jest.mock('@/lib/user-actions', () => ({
  updateUser: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    refresh: jest.fn(),
  }),
}));

describe('ProfileEditDialog', () => {
  const mockUser: User = {
    id: 'user-1',
    full_name: 'Elena Richardson',
    email: 'elena@example.com',
    role: 'Client',
    location: 'San Francisco, CA',
  };

  it('renders correctly with user data', () => {
    render(<ProfileEditDialog user={mockUser} />);
    expect(screen.getByText(/edit profile/i)).toBeInTheDocument();
  });

  it('validates form inputs', async () => {
    render(<ProfileEditDialog user={mockUser} />);
    
    // Open the dialog
    fireEvent.click(screen.getByText(/edit profile/i));
    
    // Clear inputs
    const nameInput = screen.getByLabelText(/full name/i);
    fireEvent.change(nameInput, { target: { value: '' } });
    
    fireEvent.click(screen.getByText(/save changes/i));
    
    await waitFor(() => {
      expect(screen.getByText(/name must be at least 2 characters/i)).toBeInTheDocument();
    });
  });
});
