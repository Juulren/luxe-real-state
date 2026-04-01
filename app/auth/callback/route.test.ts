import { GET } from './route';
import { createServerSupabaseClient } from '@/lib/supabase';
import { NextResponse } from 'next/server';
import { Request } from 'node-fetch';

jest.mock('@/lib/supabase', () => ({
    createServerSupabaseClient: jest.fn(),
}));

jest.mock('next/server', () => ({
    NextResponse: {
        redirect: jest.fn(),
    },
}));

describe('Auth Callback Route', () => {
    let mockSupabase: any;

    beforeEach(() => {
        mockSupabase = {
            auth: {
                exchangeCodeForSession: jest.fn(),
                getUser: jest.fn(),
            },
            from: jest.fn().mockReturnThis(),
            select: jest.fn().mockReturnThis(),
            eq: jest.fn().mockReturnThis(),
            single: jest.fn(),
        };
        (createServerSupabaseClient as jest.Mock).mockResolvedValue(mockSupabase);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should redirect to complete-profile if user has no profile', async () => {
        const request = new Request('http://localhost/auth/callback?code=test-code');
        
        mockSupabase.auth.exchangeCodeForSession.mockResolvedValue({ error: null });
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user-123' } } });
        mockSupabase.single.mockResolvedValue({ data: null, error: { code: 'PGRST116' } }); // No rows found

        await GET(request);

        expect(NextResponse.redirect).toHaveBeenCalledWith(
            expect.stringContaining('/auth/complete-profile')
        );
    });

    it('should redirect to next param if user has a profile', async () => {
        const request = new Request('http://localhost/auth/callback?code=test-code&next=/dashboard');
        
        mockSupabase.auth.exchangeCodeForSession.mockResolvedValue({ error: null });
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user-123' } } });
        mockSupabase.single.mockResolvedValue({ data: { id: 'user-123' }, error: null });

        await GET(request);

        expect(NextResponse.redirect).toHaveBeenCalledWith(
            expect.stringContaining('/dashboard')
        );
    });

    it('should redirect to home if exchange code fails', async () => {
        const request = new Request('http://localhost/auth/callback?code=test-code');
        
        mockSupabase.auth.exchangeCodeForSession.mockResolvedValue({ error: { message: 'Failed' } });

        await GET(request);

        expect(NextResponse.redirect).toHaveBeenCalledWith(
            expect.stringContaining('http://localhost/')
        );
    });

    it('should redirect to home if no code is provided', async () => {
        const request = new Request('http://localhost/auth/callback');

        await GET(request);

        expect(NextResponse.redirect).toHaveBeenCalledWith(
            expect.stringContaining('http://localhost/')
        );
    });
});
