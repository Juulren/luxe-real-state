import { render, screen } from '@testing-library/react';
import { ProfileHeader } from './profile-header';
import { User } from '@/lib/user-actions';

describe('ProfileHeader', () => {
    const mockUser: User = {
        id: 'user-1',
        full_name: 'Elena Richardson',
        email: 'elena@example.com',
        role: 'Client',
        avatar_url: '/avatars/elena.jpg',
        created_at: '2021-06-01T00:00:00Z',
    };

    it('renders user name and role', () => {
        render(<ProfileHeader user={mockUser} stats={{ saved: 12, visits: 3, sold: 1 }} />);
        expect(screen.getByText('Elena Richardson')).toBeInTheDocument();
        expect(screen.getByText(/Member since 2021/i)).toBeInTheDocument();
    });

    it('renders user stats correctly', () => {
        render(<ProfileHeader user={mockUser} stats={{ saved: 12, visits: 3, sold: 1 }} />);
        expect(screen.getByText('12')).toBeInTheDocument();
        expect(screen.getByText('Saved')).toBeInTheDocument();
        expect(screen.getByText('03')).toBeInTheDocument(); // Formatted visit count
        expect(screen.getByText('Visits')).toBeInTheDocument();
    });
});
