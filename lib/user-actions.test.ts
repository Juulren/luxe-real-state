import { fetchUsers, updateUser, deleteUser, fetchFavorites, removeFavorite, addFavorite, submitInquiry, deleteProperty, fetchAgentProperties, fetchUserProfile } from './user-actions';
import { createServerSupabaseClient } from './supabase';

// Mock the Supabase client
jest.mock('./supabase', () => ({
    createServerSupabaseClient: jest.fn(),
}));

describe('User Actions', () => {
    describe('fetchUserProfile', () => {
        it('should fetch a single user profile by ID', async () => {
            const userId = 'user-123';
            const mockUser = { id: userId, full_name: 'John Doe', email: 'john@example.com', role: 'Client' };

            const mockSingle = jest.fn().mockResolvedValue({ data: mockUser, error: null });
            const mockEq = jest.fn().mockReturnValue({
                single: mockSingle,
            });
            const mockSelect = jest.fn().mockReturnValue({
                eq: mockEq,
            });

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    select: mockSelect,
                }),
            });

            const user = await fetchUserProfile(userId);
            expect(user).toEqual(mockUser);
            expect(mockEq).toHaveBeenCalledWith('id', userId);
        });

        it('should return null if user not found or error occurs', async () => {
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    select: jest.fn().mockReturnValue({
                        eq: jest.fn().mockReturnValue({
                            single: jest.fn().mockResolvedValue({ data: null, error: { message: 'Not found' } }),
                        }),
                    }),
                }),
            });

            const user = await fetchUserProfile('unknown');
            expect(user).toBeNull();
        });
    });

    describe('deleteProperty', () => {
        it('should delete a property from Supabase', async () => {
            const propertyId = 'prop-1';

            const mockDelete = jest.fn().mockReturnValue({
                eq: jest.fn().mockResolvedValue({ error: null }),
            });

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    delete: mockDelete,
                }),
            });

            const error = await deleteProperty(propertyId);
            expect(error).toBeNull();
            expect(mockDelete).toHaveBeenCalled();
        });

        it('should return an error when deletion fails', async () => {
            const mockError = { message: 'Property deletion failed' };
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    delete: jest.fn().mockReturnValue({
                        eq: jest.fn().mockResolvedValue({ error: mockError }),
                    }),
                }),
            });

            const error = await deleteProperty('prop-1');
            expect(error).toEqual(mockError);
        });
    });

    describe('fetchUsers', () => {
        it('should fetch a list of users from Supabase', async () => {
            const mockUsers = [
                { id: '1', full_name: 'Admin User', email: 'admin@test.com', role: 'Admin' },
                { id: '2', full_name: 'Agent User', email: 'agent@test.com', role: 'Agent' },
            ];

            const mockSelect = jest.fn().mockReturnValue({
                order: jest.fn().mockResolvedValue({ data: mockUsers, error: null }),
            });

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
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
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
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

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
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
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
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

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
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
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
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

    describe('fetchFavorites', () => {
        it('should fetch favorited properties for a user', async () => {
            const userId = 'user-1';
            const mockFavorites = [
                { property_id: 'prop-1', properties: { id: 'prop-1', title: 'Prop 1' } },
            ];

            const mockSelect = jest.fn().mockReturnValue({
                eq: jest.fn().mockResolvedValue({ data: mockFavorites, error: null }),
            });

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    select: mockSelect,
                }),
            });

            const favorites = await fetchFavorites(userId);
            expect(Array.isArray(favorites)).toBe(true);
            expect(favorites.length).toBe(1);
            expect(favorites[0]).toEqual({
                id: 'prop-1',
                title: 'Prop 1',
                amenities: [],
                images: [],
                location: undefined
            });
        });

        it('should return an empty array on error', async () => {
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    select: jest.fn().mockReturnValue({
                        eq: jest.fn().mockResolvedValue({ data: null, error: { message: 'Error' } }),
                    }),
                }),
            });

            const favorites = await fetchFavorites('user-1');
            expect(favorites).toEqual([]);
        });
    });

    describe('removeFavorite', () => {
        it('should remove a favorite for a user', async () => {
            const userId = 'user-1';
            const propertyId = 'prop-1';

            const mockDelete = jest.fn().mockReturnValue({
                match: jest.fn().mockResolvedValue({ error: null }),
            });

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    delete: mockDelete,
                }),
            });

            const error = await removeFavorite(userId, propertyId);
            expect(error).toBeNull();
        });

        it('should return an error when removal fails', async () => {
            const mockError = { message: 'Removal failed' };
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    delete: jest.fn().mockReturnValue({
                        match: jest.fn().mockResolvedValue({ error: mockError }),
                    }),
                }),
            });

            const error = await removeFavorite('user-1', 'prop-1');
            expect(error).toEqual(mockError);
        });
    });

    describe('addFavorite', () => {
        it('should add a favorite for a user', async () => {
            const userId = 'user-1';
            const propertyId = 'prop-1';

            const mockInsert = jest.fn().mockResolvedValue({ error: null });

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    insert: mockInsert,
                }),
            });

            const error = await addFavorite(userId, propertyId);
            expect(error).toBeNull();
            expect(mockInsert).toHaveBeenCalledWith({ user_id: userId, property_id: propertyId });
        });

        it('should return an error when addition fails', async () => {
            const mockError = { message: 'Addition failed' };
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    insert: jest.fn().mockResolvedValue({ error: mockError }),
                }),
            });

            const error = await addFavorite('user-1', 'prop-1');
            expect(error).toEqual(mockError);
        });
    });

    describe('submitInquiry', () => {
        it('should submit an inquiry to Supabase', async () => {
            const inquiryData = {
                property_id: 'prop-1',
                user_name: 'John Doe',
                user_email: 'john@test.com',
                type: 'Inquiry' as const,
            };

            const mockInsert = jest.fn().mockResolvedValue({ error: null });

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    insert: mockInsert,
                }),
            });

            const error = await submitInquiry(inquiryData);
            expect(error).toBeNull();
            expect(mockInsert).toHaveBeenCalledWith(inquiryData);
        });

        it('should return an error when submission fails', async () => {
            const mockError = { message: 'Submission failed' };
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    insert: jest.fn().mockResolvedValue({ error: mockError }),
                }),
            });

            const error = await submitInquiry({
                property_id: 'prop-1',
                user_name: 'Name',
                user_email: 'email@test.com',
                type: 'Inquiry',
            });
            expect(error).toEqual(mockError);
        });
    });

    describe('fetchPropertyById', () => {
        // ... existing tests ...
    });

    describe('fetchDashboardStats', () => {
        // ... existing tests ...
    });

    describe('fetchAgentProperties', () => {
        it('should fetch paginated properties from Supabase', async () => {
            const mockProperties = [
                { id: '1', title: 'Prop 1' },
                { id: '2', title: 'Prop 2' },
            ];

            const mockRange = jest.fn().mockResolvedValue({ data: mockProperties, error: null, count: 24 });
            const mockOrder = jest.fn().mockReturnValue({
                range: mockRange,
            });

            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    select: jest.fn().mockReturnValue({
                        order: mockOrder,
                    }),
                }),
            });

            const result = await fetchAgentProperties({ page: 1, pageSize: 5 });
            
            expect(result.data).toEqual(mockProperties.map(p => ({
                ...p,
                amenities: [],
                images: [],
                location: undefined
            })));
            expect(result.totalCount).toBe(24);
            expect(mockRange).toHaveBeenCalledWith(0, 4); // Page 1, size 5: 0-4
        });

        it('should handle different pages correctly', async () => {
            const mockRange = jest.fn().mockResolvedValue({ data: [], error: null, count: 24 });
            (createServerSupabaseClient as jest.Mock).mockResolvedValue({
                from: jest.fn().mockReturnValue({
                    select: jest.fn().mockReturnValue({
                        order: jest.fn().mockReturnValue({
                            range: mockRange,
                        }),
                    }),
                }),
            });

            await fetchAgentProperties({ page: 3, pageSize: 10 });
            
            expect(mockRange).toHaveBeenCalledWith(20, 29); // Page 3, size 10: 20-29
        });
    });
});
