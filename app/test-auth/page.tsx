'use client';

import { createClient } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

/**
 * Test page for social auth redirect flow.
 */
export default function TestAuthPage() {
    const supabase = createClient();
    const [loading, setLoading] = useState<string | null>(null);

    const handleSocialLogin = async (provider: 'google' | 'github' | 'linkedin_oidc' | 'facebook') => {
        setLoading(provider);
        const { error } = await supabase.auth.signInWithOAuth({
            provider,
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
                scopes: provider === 'github' ? 'read:user user:email' : undefined,
            },
        });

        if (error) {
            console.error('Error logging in:', error.message);
            alert(`Error logging in with ${provider}: ${error.message}`);
        }
        setLoading(null);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8">
            <h1 className="text-3xl font-bold">Social Auth Test</h1>
            <p className="text-muted-foreground">Test the redirect flow for each provider.</p>
            
            <div className="grid grid-cols-2 gap-4">
                <Button 
                    onClick={() => handleSocialLogin('google')} 
                    disabled={loading !== null}
                >
                    {loading === 'google' ? 'Redirecting...' : 'Test Google'}
                </Button>
                <Button 
                    onClick={() => handleSocialLogin('github')} 
                    disabled={loading !== null}
                >
                    {loading === 'github' ? 'Redirecting...' : 'Test GitHub'}
                </Button>
                <Button 
                    onClick={() => handleSocialLogin('linkedin_oidc')} 
                    disabled={loading !== null}
                >
                    {loading === 'linkedin_oidc' ? 'Redirecting...' : 'Test LinkedIn'}
                </Button>
                <Button 
                    onClick={() => handleSocialLogin('facebook')} 
                    disabled={loading !== null}
                >
                    {loading === 'facebook' ? 'Redirecting...' : 'Test Facebook'}
                </Button>
            </div>
        </div>
    );
}
