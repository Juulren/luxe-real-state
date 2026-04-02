'use server';

import { createServerSupabaseClient } from '@/lib/supabase';
import { fetchUserProfile, User } from '@/lib/user-actions';

/**
 * Server action to fetch the current user's profile.
 * 
 * @returns {Promise<User | null>} The user profile data, or null if not authenticated or not found.
 */
export async function getProfile(): Promise<User | null> {
    const supabase = await createServerSupabaseClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
        return null;
    }
    
    return await fetchUserProfile(user.id);
}
