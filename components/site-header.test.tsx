import { render, screen, fireEvent } from '@testing-library/react';
import { SiteHeader } from './site-header';
import { useSocialAuth } from '@/hooks/use-social-auth';

jest.mock('@/hooks/use-social-auth', () => ({
    useSocialAuth: jest.fn(),
}));

// Mock AuthModals to avoid dealing with Dialog primitives in unit tests
jest.mock('./auth-modals', () => ({
    AuthModals: ({ isOpen, onOpenChange }: any) => (
        isOpen ? <div data-testid="auth-modal">Mock Auth Modal <button onClick={() => onOpenChange(false)}>Close</button></div> : null
    ),
}));

jest.mock('./user-nav', () => ({
    UserNav: () => <div data-testid="user-nav">Mock User Nav</div>,
}));

describe('SiteHeader', () => {
    beforeEach(() => {
        (useSocialAuth as jest.Mock).mockReturnValue({
            user: null,
            isLoading: false,
        });
    });

    it('renders login and signup buttons when unauthenticated', () => {
        render(<SiteHeader />);
        expect(screen.getByRole('button', { name: /Log In/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Sign Up/i })).toBeInTheDocument();
    });

    it('opens auth modal with login view when login button is clicked', () => {
        render(<SiteHeader />);
        fireEvent.click(screen.getByRole('button', { name: /Log In/i }));
        expect(screen.getByTestId('auth-modal')).toBeInTheDocument();
    });

    it('opens auth modal with signup view when signup button is clicked', () => {
        render(<SiteHeader />);
        fireEvent.click(screen.getByRole('button', { name: /Sign Up/i }));
        expect(screen.getByTestId('auth-modal')).toBeInTheDocument();
    });

    it('shows UserNav when authenticated', () => {
        (useSocialAuth as jest.Mock).mockReturnValue({
            user: { id: '1', email: 'test@example.com' },
            isLoading: false,
        });
        render(<SiteHeader />);
        expect(screen.queryByRole('button', { name: /Log In/i })).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /Sign Up/i })).not.toBeInTheDocument();
        expect(screen.getByTestId('user-nav')).toBeInTheDocument();
    });
});
