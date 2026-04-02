import { renderHook, act } from '@testing-library/react';
import { useSocialAuth } from './use-social-auth';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

jest.mock('@/lib/supabase', () => ({
    createClient: jest.fn(),
}));

jest.mock('next/navigation', () => ({
    useRouter: jest.fn(),
}));

describe('useSocialAuth Hook', () => {
    let mockSupabase: any;
    let mockRouter: any;

    beforeEach(() => {
        mockSupabase = {
            auth: {
                signInWithOAuth: jest.fn(),
                signOut: jest.fn(),
                getSession: jest.fn().mockResolvedValue({ data: { session: null }, error: null }),
                onAuthStateChange: jest.fn().mockReturnValue({
                    data: { subscription: { unsubscribe: jest.fn() } },
                }),
            },
        };
        mockRouter = {
            push: jest.fn(),
            refresh: jest.fn(),
        };

        (createClient as jest.Mock).mockReturnValue(mockSupabase);
        (useRouter as jest.Mock).mockReturnValue(mockRouter);
        
        // Mock window.location.origin properly for JSDOM
        const mockLocation = {
            origin: 'http://localhost',
            href: 'http://localhost/',
            assign: jest.fn(),
            replace: jest.fn(),
            reload: jest.fn(),
            toString: () => 'http://localhost/',
        };
        
        delete (window as any).location;
        window.location = mockLocation as any;
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should call signInWithOAuth with correct provider and redirect URL', async () => {
        mockSupabase.auth.signInWithOAuth.mockResolvedValue({ error: null });
        
        const { result } = renderHook(() => useSocialAuth());
        
        await act(async () => {
            await result.current.signIn('google');
        });

        expect(mockSupabase.auth.signInWithOAuth).toHaveBeenCalledWith({
            provider: 'google',
            options: {
                redirectTo: 'http://localhost/auth/callback',
            },
        });
    });

    it('should set loading state correctly during signIn', async () => {
        let resolveSignIn: any;
        const signInPromise = new Promise((resolve) => {
            resolveSignIn = resolve;
        });
        mockSupabase.auth.signInWithOAuth.mockReturnValue(signInPromise);
        
        const { result } = renderHook(() => useSocialAuth());
        
        let callPromise: any;
        act(() => {
            callPromise = result.current.signIn('github');
        });

        expect(result.current.loading).toBe('github');

        await act(async () => {
            resolveSignIn({ error: null });
            await callPromise;
        });

        expect(result.current.loading).toBe(null);
    });

    it('should call signOut and refresh router', async () => {
        mockSupabase.auth.signOut.mockResolvedValue({ error: null });
        
        const { result } = renderHook(() => useSocialAuth());
        
        await act(async () => {
            await result.current.signOut();
        });

        expect(mockSupabase.auth.signOut).toHaveBeenCalled();
        expect(mockRouter.refresh).toHaveBeenCalled();
    });

    it('should handle errors during signIn', async () => {
        const mockError = { message: 'Auth failed' };
        mockSupabase.auth.signInWithOAuth.mockResolvedValue({ error: mockError });
        
        const { result } = renderHook(() => useSocialAuth());
        
        await act(async () => {
            await result.current.signIn('facebook');
        });

        expect(result.current.error).toBe('Auth failed');
        expect(result.current.loading).toBe(null);
    });

    it('should handle errors during signOut', async () => {
        const mockError = { message: 'Sign out failed' };
        mockSupabase.auth.signOut.mockResolvedValue({ error: mockError });
        
        const { result } = renderHook(() => useSocialAuth());
        
        await act(async () => {
            await result.current.signOut();
        });

        expect(result.current.error).toBe('Sign out failed');
    });

    it('should handle exceptions during signIn', async () => {
        mockSupabase.auth.signInWithOAuth.mockImplementation(() => {
            throw new Error('Unexpected error');
        });
        
        const { result } = renderHook(() => useSocialAuth());
        
        await act(async () => {
            await result.current.signIn('google');
        });

        expect(result.current.error).toBe('Unexpected error');
        expect(result.current.loading).toBe(null);
    });

    it('should handle exceptions during signOut', async () => {
        mockSupabase.auth.signOut.mockImplementation(() => {
            throw new Error('Signout exception');
        });
        
        const { result } = renderHook(() => useSocialAuth());
        
        await act(async () => {
            await result.current.signOut();
        });

        expect(result.current.error).toBe('Signout exception');
    });
});
