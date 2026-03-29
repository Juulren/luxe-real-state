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

export const updateUser = async (userId: string, updates: Partial<User>): Promise<any | null> => {
    const supabase = getSupabaseClient();
    const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId);

    if (error) {
        console.error('Error updating user:', error);
        return error;
    }

    return null;
};

export const deleteUser = async (userId: string): Promise<any | null> => {
    const supabase = getSupabaseClient();
    const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', userId);

    if (error) {
        console.error('Error deleting user:', error);
        return error;
    }

    return null;
};
