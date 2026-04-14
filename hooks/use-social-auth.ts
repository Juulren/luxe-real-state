'use client';

import { useState, useCallback, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Provider, User } from '@supabase/supabase-js';
import { useTabSync } from './use-tab-sync';

/**
 * Custom hook for social authentication using Supabase.
 * Simplified for Demo Mode: Automatically logs in as Admin.
 */
export function useSocialAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const supabase = createClient();
    const router = useRouter();

    const { sendMessage } = useTabSync((type) => {
        if (type === 'auth_state_changed') {
            router.refresh();
        }
    });

    useEffect(() => {
        const getSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user ?? null);
        };

        getSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            setUser(session?.user ?? null);
            if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
                sendMessage('auth_state_changed');
            }
        });

        return () => subscription.unsubscribe();
    }, [supabase, sendMessage]);

    const signIn = useCallback(async (provider: Provider) => {
        setLoading(provider);
        setError(null);

        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider,
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });
            
            if (error) throw error;
            
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred during sign in');
        } finally {
            setLoading(null);
        }
    }, [supabase]);

    const signOut = useCallback(async () => {
        try {
            await supabase.auth.signOut();
            router.push('/');
            router.refresh();
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred during sign out');
        }
    }, [supabase, router]);

    return {
        user,
        signIn,
        signOut,
        loading,
        isLoading: !!loading,
        error,
    };
}
