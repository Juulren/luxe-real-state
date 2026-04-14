import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase';

/**
 * Route handler for Supabase Auth callback.
 * Exchanges the code for a session and redirects the user.
 */
export async function GET(request: Request) {
    const requestUrl = new URL(request.url);
    const code = requestUrl.searchParams.get('code');
    const authError = requestUrl.searchParams.get('error');
    const authErrorDescription = requestUrl.searchParams.get('error_description');
    const next = requestUrl.searchParams.get('next') ?? '/';
    const origin = requestUrl.origin;

    console.log('Auth callback received:', { 
        code: code ? 'Present' : 'Missing', 
        error: authError, 
        description: authErrorDescription,
        origin, 
        next 
    });

    try {
        if (authError) {
            console.error('Auth error param detected:', authError, authErrorDescription);
            return NextResponse.redirect(`${origin}/auth/auth-code-error?message=${encodeURIComponent(authErrorDescription || authError)}`);
        }

        if (code) {
            const supabase = await createServerSupabaseClient();
            console.log('Exchanging code for session...');
            const { data, error } = await supabase.auth.exchangeCodeForSession(code);
            
            if (error) {
                console.error('Code exchange failed:', error.status, error.message);
                return NextResponse.redirect(`${origin}/auth/auth-code-error?message=${encodeURIComponent(error.message)}`);
            }
            
            console.log('Session created successfully');
            
            const { data: { user }, error: userError } = await supabase.auth.getUser();
                
            if (userError) {
                console.error('Error getting user after code exchange:', userError.message);
                return NextResponse.redirect(`${origin}/auth/auth-code-error?message=${encodeURIComponent(userError.message)}`);
            }

            if (user) {
                console.log('Checking profile for user:', user.id);
                const { data: profile, error: profileError } = await supabase
                    .from('profiles')
                    .select('id')
                    .eq('id', user.id)
                    .single();

                if (profileError && profileError.code !== 'PGRST116') {
                    console.error('Error checking profile:', profileError.message);
                }

                if (!profile) {
                    console.log('No profile found, redirecting to complete-profile');
                    return NextResponse.redirect(`${origin}/auth/complete-profile`);
                }
            }

            console.log('Auth successful, redirecting to:', next);
            return NextResponse.redirect(`${origin}${next}`);
        }
    } catch (e: any) {
        console.error('Unexpected error in auth callback route:', e);
        return NextResponse.redirect(`${origin}/auth/auth-code-error?message=${encodeURIComponent(e.message || 'Internal Server Error')}`);
    }

    console.warn('No code or error found in callback');
    return NextResponse.redirect(`${origin}/auth/auth-code-error?message=No+code+provided`);
}
