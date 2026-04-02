import { render, screen, fireEvent } from '@testing-library/react';
import { SocialLoginButtons } from './social-login-buttons';
import { useSocialAuth } from '@/hooks/use-social-auth';

jest.mock('@/hooks/use-social-auth', () => ({
    useSocialAuth: jest.fn(),
}));

describe('SocialLoginButtons', () => {
    let mockSignIn: jest.Mock;

    beforeEach(() => {
        mockSignIn = jest.fn();
        (useSocialAuth as jest.Mock).mockReturnValue({
            signIn: mockSignIn,
            isLoading: false,
            error: null,
        });
    });

    it('renders all social login buttons', () => {
        render(<SocialLoginButtons />);
        expect(screen.getByRole('button', { name: /Continue with Google/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Continue with GitHub/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Continue with LinkedIn/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Continue with Facebook/i })).toBeInTheDocument();
    });

    it('renders simplified labels when using 2 columns', () => {
        render(<SocialLoginButtons columns={2} />);
        expect(screen.getByRole('button', { name: /^Google$/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /^GitHub$/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /^LinkedIn$/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /^Facebook$/i })).toBeInTheDocument();
    });

    it('calls signIn with correct provider when clicked', () => {
        render(<SocialLoginButtons />);
        
        fireEvent.click(screen.getByRole('button', { name: /Continue with Google/i }));
        expect(mockSignIn).toHaveBeenCalledWith('google');

        fireEvent.click(screen.getByRole('button', { name: /Continue with GitHub/i }));
        expect(mockSignIn).toHaveBeenCalledWith('github');

        fireEvent.click(screen.getByRole('button', { name: /Continue with LinkedIn/i }));
        expect(mockSignIn).toHaveBeenCalledWith('linkedin_oidc');

        fireEvent.click(screen.getByRole('button', { name: /Continue with Facebook/i }));
        expect(mockSignIn).toHaveBeenCalledWith('facebook');
    });

    it('disables buttons when loading', () => {
        (useSocialAuth as jest.Mock).mockReturnValue({
            signIn: mockSignIn,
            isLoading: true,
            error: null,
        });

        render(<SocialLoginButtons />);
        const buttons = screen.getAllByRole('button');
        buttons.forEach(button => {
            expect(button).toBeDisabled();
        });
    });
});
