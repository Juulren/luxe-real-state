'use client';

import { useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Provider } from '@supabase/supabase-js';

/**
 * Custom hook to manage social authentication flows using Supabase.
 * 
 * @returns An object containing the login/logout functions and current status.
 */
export function useSocialAuth() {
    const supabase = createClient();
    const router = useRouter();
    const [loading, setLoading] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    /**
     * Initiates the OAuth login flow for a given provider.
     */
    const signIn = useCallback(async (provider: Provider) => {
        setLoading(provider);
        setError(null);

        try {
            const { error: authError } = await supabase.auth.signInWithOAuth({
                provider,
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });

            if (authError) {
                setError(authError.message);
            }
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred during login');
        } finally {
            setLoading(null);
        }
    }, [supabase]);

    /**
     * Signs out the current user and refreshes the application state.
     */
    const signOut = useCallback(async () => {
        setError(null);
        try {
            const { error: authError } = await supabase.auth.signOut();
            if (authError) {
                setError(authError.message);
            } else {
                router.refresh();
            }
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred during sign out');
        }
    }, [supabase, router]);

    return {
        signIn,
        signOut,
        loading,
        error,
    };
}
