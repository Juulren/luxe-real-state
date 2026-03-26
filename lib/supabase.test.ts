import { getSupabaseClient } from './supabase';

describe('Supabase Connection', () => {
    it('should be able to connect to Supabase', async () => {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase.from('properties').select('*').limit(1);
        
        if (error) {
            console.error('Supabase connection error:', error);
        }
        
        expect(error).toBeNull();
    });
});
