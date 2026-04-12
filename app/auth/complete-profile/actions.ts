'use server';

import { createServerSupabaseClient } from '@/lib/supabase';
import { redirect } from 'next/navigation';

/**
 * Server action to complete the user profile after social login.
 */
export async function completeProfile(formData: FormData) {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Unauthorized');
    }

    const fullName = formData.get('fullName') as string;
    const role = formData.get('role') as string;

    const { error } = await supabase
        .from('profiles')
        .upsert({
            id: user.id,
            full_name: fullName,
            email: user.email,
            role: role,
            updated_at: new Date().toISOString(),
        });

    if (error) {
        throw new Error(`Failed to create profile: ${error.message}`);
    }

    if (role === 'Agent') {
        redirect('/agent/dashboard');
    } else {
        redirect('/properties');
    }
}
