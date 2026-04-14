import { renderHook, act } from '@testing-library/react';
import { useSocialAuth } from './use-social-auth';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

// Mock Supabase client
jest.mock('@/lib/supabase', () => ({
    createClient: jest.fn(),
}));

// Mock Next.js router
jest.mock('next/navigation', () => ({
    useRouter: jest.fn(),
}));

describe('useSocialAuth Hook', () => {
    let mockSupabase: any;
    let mockRouter: any;

    beforeEach(() => {
        jest.clearAllMocks();
        
        mockSupabase = {
            auth: {
                getSession: jest.fn().mockResolvedValue({ data: { session: null } }),
                onAuthStateChange: jest.fn().mockReturnValue({ data: { subscription: { unsubscribe: jest.fn() } } }),
                signInWithOAuth: jest.fn(),
                signOut: jest.fn(),
            },
        };
        (createClient as jest.Mock).mockReturnValue(mockSupabase);

        mockRouter = {
            push: jest.fn(),
            refresh: jest.fn(),
        };
        (useRouter as jest.Mock).mockReturnValue(mockRouter);
    });

    it('should initialize with null user and loading false', async () => {
        const { result } = renderHook(() => useSocialAuth());
        expect(result.current.user).toBe(null);
        expect(result.current.isLoading).toBe(false);
    });

    it('should call signInWithOAuth with correct parameters', async () => {
        const { result } = renderHook(() => useSocialAuth());
        
        await act(async () => {
            await result.current.signIn('github' as any);
        });

        expect(mockSupabase.auth.signInWithOAuth).toHaveBeenCalledWith({
            provider: 'github',
            options: {
                redirectTo: expect.stringContaining('/auth/callback'),
            },
        });
    });

    it('should call signOut and redirect to home', async () => {
        mockSupabase.auth.signOut.mockResolvedValue({ error: null });
        const { result } = renderHook(() => useSocialAuth());
        
        await act(async () => {
            await result.current.signOut();
        });

        expect(mockSupabase.auth.signOut).toHaveBeenCalled();
        expect(mockRouter.push).toHaveBeenCalledWith('/');
    });
});
