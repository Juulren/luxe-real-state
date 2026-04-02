import { render, screen } from '@testing-library/react';
import LoginPage from './page';

// Mock SocialLoginButtons to simplify layout tests
jest.mock('@/components/social-login-buttons', () => ({
    SocialLoginButtons: () => <div data-testid="social-buttons">Social Login Buttons</div>,
}));

describe('LoginPage', () => {
    it('renders the login page layout', () => {
        render(<LoginPage />);
        expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
        expect(screen.getByText(/Sign in to your LuxeEstate account/i)).toBeInTheDocument();
        expect(screen.getByTestId('social-buttons')).toBeInTheDocument();
    });

    it('renders the "Or continue with email" separator', () => {
        render(<LoginPage />);
        expect(screen.getByText(/Or continue with email/i)).toBeInTheDocument();
    });

    it('renders a link to the home page', () => {
        render(<LoginPage />);
        expect(screen.getByRole('link', { name: /LuxeEstate/i })).toHaveAttribute('href', '/');
    });
});
