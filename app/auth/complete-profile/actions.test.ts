import { completeProfile } from './actions';
import { createServerSupabaseClient } from '@/lib/supabase';
import { redirect } from 'next/navigation';

jest.mock('@/lib/supabase', () => ({
    createServerSupabaseClient: jest.fn(),
}));

jest.mock('next/navigation', () => ({
    redirect: jest.fn(),
}));

describe('Complete Profile Action', () => {
    let mockSupabase: any;

    beforeEach(() => {
        mockSupabase = {
            auth: {
                getUser: jest.fn(),
            },
            from: jest.fn().mockReturnThis(),
            upsert: jest.fn(),
        };
        (createServerSupabaseClient as jest.Mock).mockResolvedValue(mockSupabase);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should upsert profile and redirect to dashboard for Agent', async () => {
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user-123', email: 'test@example.com' } } });
        mockSupabase.upsert.mockResolvedValue({ error: null });

        const formData = new FormData();
        formData.append('fullName', 'John Doe');
        formData.append('role', 'Agent');

        await completeProfile(formData);

        expect(mockSupabase.from).toHaveBeenCalledWith('profiles');
        expect(mockSupabase.upsert).toHaveBeenCalledWith(expect.objectContaining({
            id: 'user-123',
            full_name: 'John Doe',
            email: 'test@example.com',
            role: 'Agent',
        }));
        expect(redirect).toHaveBeenCalledWith('/agent/dashboard');
    });

    it('should upsert profile and redirect to properties for Client', async () => {
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user-456', email: 'client@example.com' } } });
        mockSupabase.upsert.mockResolvedValue({ error: null });

        const formData = new FormData();
        formData.append('fullName', 'Jane Client');
        formData.append('role', 'Client');

        await completeProfile(formData);

        expect(redirect).toHaveBeenCalledWith('/properties');
    });

    it('should throw error if user is not authenticated', async () => {
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: null } });

        const formData = new FormData();
        formData.append('fullName', 'John Doe');
        formData.append('role', 'Agent');

        await expect(completeProfile(formData)).rejects.toThrow('Unauthorized');
    });
});
