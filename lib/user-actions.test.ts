import { fetchUsers, updateUser, deleteUser } from './user-actions';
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

    describe('updateUser', () => {
        it('should update user details in Supabase', async () => {
            const userId = '1';
            const updates = { full_name: 'Updated Name', role: 'Agent' as const };

            const mockUpdate = jest.fn().mockReturnValue({
                eq: jest.fn().mockResolvedValue({ error: null }),
            });

            (getSupabaseClient as jest.Mock).mockReturnValue({
                from: jest.fn().mockReturnValue({
                    update: mockUpdate,
                }),
            });

            const error = await updateUser(userId, updates);
            expect(error).toBeNull();
            expect(mockUpdate).toHaveBeenCalledWith(updates);
        });

        it('should return an error when update fails', async () => {
            const mockError = { message: 'Update failed' };
            (getSupabaseClient as jest.Mock).mockReturnValue({
                from: jest.fn().mockReturnValue({
                    update: jest.fn().mockReturnValue({
                        eq: jest.fn().mockResolvedValue({ error: mockError }),
                    }),
                }),
            });

            const error = await updateUser('1', { full_name: 'Name' });
            expect(error).toEqual(mockError);
        });
    });

    describe('deleteUser', () => {
        it('should delete a user from Supabase', async () => {
            const userId = '1';

            const mockDelete = jest.fn().mockReturnValue({
                eq: jest.fn().mockResolvedValue({ error: null }),
            });

            (getSupabaseClient as jest.Mock).mockReturnValue({
                from: jest.fn().mockReturnValue({
                    delete: mockDelete,
                }),
            });

            const error = await deleteUser(userId);
            expect(error).toBeNull();
            expect(mockDelete).toHaveBeenCalled();
        });

        it('should return an error when deletion fails', async () => {
            const mockError = { message: 'Deletion failed' };
            (getSupabaseClient as jest.Mock).mockReturnValue({
                from: jest.fn().mockReturnValue({
                    delete: jest.fn().mockReturnValue({
                        eq: jest.fn().mockResolvedValue({ error: mockError }),
                    }),
                }),
            });

            const error = await deleteUser('1');
            expect(error).toEqual(mockError);
        });
    });
});
