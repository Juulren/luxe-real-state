import { render, screen } from '@testing-library/react';
import ProfilePage from './page';
import { getProfile } from './actions';

jest.mock('./actions', () => ({
    getProfile: jest.fn(),
}));

jest.mock('@/components/profile-header', () => ({
    ProfileHeader: ({ user }: any) => <div data-testid="profile-header">{user.full_name}</div>,
}));

jest.mock('next/navigation', () => ({
    redirect: jest.fn(),
}));

describe('Profile Page', () => {
    it('renders the profile header with user data', async () => {
        const mockUser = { full_name: 'Elena Richardson', created_at: '2021-06-01T00:00:00Z' };
        (getProfile as jest.Mock).mockResolvedValue(mockUser);

        render(await ProfilePage());
        
        expect(screen.getByTestId('profile-header')).toBeInTheDocument();
        expect(screen.getByText('Elena Richardson')).toBeInTheDocument();
    });
});
