import { getProfile } from './actions';
import { createServerSupabaseClient } from '@/lib/supabase';
import { fetchUserProfile } from '@/lib/user-actions';

jest.mock('@/lib/supabase', () => ({
    createServerSupabaseClient: jest.fn(),
}));

jest.mock('@/lib/user-actions', () => ({
    fetchUserProfile: jest.fn(),
}));

describe('Profile Actions', () => {
    describe('getProfile', () => {
        it('should return the profile for the authenticated user', async () => {
            const mockUser = { id: 'user-123', email: 'test@test.com' };
            const mockProfile = { id: 'user-123', full_name: 'Test User', role: 'Client' };

            const mockAuthGetUser = jest.fn().mockResolvedValue({ data: { user: mockUser }, error: null });
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                auth: {
                    getUser: mockAuthGetUser,
                },
            });

            (fetchUserProfile as jest.Mock).mockResolvedValue(mockProfile);

            const profile = await getProfile();
            expect(profile).toEqual(mockProfile);
            expect(fetchUserProfile).toHaveBeenCalledWith('user-123');
        });

        it('should return null if not authenticated', async () => {
            const mockAuthGetUser = jest.fn().mockResolvedValue({ data: { user: null }, error: null });
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                auth: {
                    getUser: mockAuthGetUser,
                },
            });

            const profile = await getProfile();
            expect(profile).toBeNull();
        });

        it('should return null if fetchUserProfile fails', async () => {
            const mockUser = { id: 'user-123' };
            const mockAuthGetUser = jest.fn().mockResolvedValue({ data: { user: mockUser }, error: null });
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                auth: {
                    getUser: mockAuthGetUser,
                },
            });

            (fetchUserProfile as jest.Mock).mockResolvedValue(null);

            const profile = await getProfile();
            expect(profile).toBeNull();
        });
    });
});
