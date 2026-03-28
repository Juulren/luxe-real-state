import { fetchUsers } from './user-actions';
import { getSupabaseClient } from './supabase';

// Mock the Supabase client
jest.mock('./supabase', () => ({
    getSupabaseClient: jest.fn(),
}));

describe('User Actions', () => {
    describe('fetchUsers', () => {
        it('should fetch a list of users from Supabase', async () => {
            const mockUsers = [
                { id: '1', full_name: 'Admin User', email: 'admin@test.com', role: 'Admin' },
                { id: '2', full_name: 'Agent User', email: 'agent@test.com', role: 'Agent' },
            ];

            const mockSelect = jest.fn().mockReturnValue({
                order: jest.fn().mockResolvedValue({ data: mockUsers, error: null }),
            });

            (getSupabaseClient as jest.Mock).mockReturnValue({
                from: jest.fn().mockReturnValue({
                    select: mockSelect,
                }),
            });

            const users = await fetchUsers();
            expect(Array.isArray(users)).toBe(true);
            expect(users.length).toBe(2);
            expect(users[0].full_name).toBe('Admin User');
            expect(users[1].role).toBe('Agent');
        });

        it('should return an empty array on error', async () => {
            (getSupabaseClient as jest.Mock).mockReturnValue({
                from: jest.fn().mockReturnValue({
                    select: jest.fn().mockReturnValue({
                        order: jest.fn().mockResolvedValue({ data: null, error: { message: 'Error' } }),
                    }),
                }),
            });

            const users = await fetchUsers();
            expect(users).toEqual([]);
        });
    });
});
