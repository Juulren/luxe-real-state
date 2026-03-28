import { getSupabaseClient } from './supabase';

export type UserRole = 'Admin' | 'Agent' | 'Client';

export interface User {
    id: string;
    full_name: string;
    email: string;
    avatar_url?: string;
    role: UserRole;
    created_at?: string;
}

export const fetchUsers = async (): Promise<User[]> => {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('full_name', { ascending: true });

    if (error) {
        console.error('Error fetching users:', error);
        return [];
    }

    return (data as any[]) || [];
};
