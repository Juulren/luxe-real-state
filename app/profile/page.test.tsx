import { render, screen } from '@testing-library/react';
import ProfilePage from './page';
import { getProfile } from './actions';
import { fetchFavorites } from '@/lib/user-actions';

jest.mock('./actions', () => ({
    getProfile: jest.fn(),
}));

jest.mock('@/lib/user-actions', () => ({
    fetchFavorites: jest.fn(),
}));

jest.mock('@/components/profile-header', () => ({
    ProfileHeader: ({ user }: any) => <div data-testid="profile-header">{user.full_name}</div>,
}));

jest.mock('@/components/saved-properties-container', () => ({
    SavedPropertiesContainer: () => <div data-testid="saved-properties">Saved Properties</div>,
}));

jest.mock('@/components/scheduled-visits-list', () => ({
    ScheduledVisitsList: () => <div data-testid="scheduled-visits">Scheduled Visits</div>,
}));

jest.mock('@/components/account-preferences', () => ({
    AccountPreferences: () => <div data-testid="account-preferences">Account Preferences</div>,
}));

jest.mock('next/navigation', () => ({
    redirect: jest.fn(),
    useRouter: () => ({
        refresh: jest.fn(),
    }),
}));

describe('Profile Page', () => {
    it('renders the profile header and tabs with user data', async () => {
        const mockUser = { id: 'user-123', full_name: 'Elena Richardson', created_at: '2021-06-01T00:00:00Z', email: 'elena@test.com' };
        (getProfile as jest.Mock).mockResolvedValue(mockUser);
        (fetchFavorites as jest.Mock).mockResolvedValue([]);

        render(await ProfilePage());
        
        expect(screen.getByTestId('profile-header')).toBeInTheDocument();
        expect(screen.getByText('Elena Richardson')).toBeInTheDocument();
        
        // Verify tabs are present using accessible roles
        expect(screen.getByRole('tab', { name: /saved/i })).toBeInTheDocument();
        expect(screen.getByRole('tab', { name: /visits/i })).toBeInTheDocument();
        expect(screen.getByRole('tab', { name: /settings/i })).toBeInTheDocument();
    });
});
