import { render, screen } from '@testing-library/react';
import { AuthModals } from './auth-modals';

// Mock SocialLoginButtons to avoid extra dependencies in these tests
jest.mock('./social-login-buttons', () => ({
    SocialLoginButtons: () => <div data-testid="social-buttons">Social Login Buttons</div>,
}));

// Mock Radix UI Dialog primitives which can be tricky in JSDOM
jest.mock('@/components/ui/dialog', () => ({
    Dialog: ({ children, open }: any) => (open ? <div data-testid="dialog-root">{children}</div> : null),
    DialogContent: ({ children }: any) => <div>{children}</div>,
    DialogHeader: ({ children }: any) => <div>{children}</div>,
    DialogTitle: ({ children }: any) => <div>{children}</div>,
    DialogDescription: ({ children }: any) => <div>{children}</div>,
}));

describe('AuthModals', () => {
    it('renders login view correctly', () => {
        render(<AuthModals isOpen={true} onOpenChange={() => {}} defaultView="login" />);
        expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
        expect(screen.getByText(/Sign in to manage your properties/i)).toBeInTheDocument();
        expect(screen.getByTestId('social-buttons')).toBeInTheDocument();
    });

    it('renders signup view correctly', () => {
        render(<AuthModals isOpen={true} onOpenChange={() => {}} defaultView="signup" />);
        expect(screen.getByText(/Create an account/i)).toBeInTheDocument();
        expect(screen.getByText(/Join LuxeEstate to find and save/i)).toBeInTheDocument();
        expect(screen.getByTestId('social-buttons')).toBeInTheDocument();
    });

    it('does not render when closed', () => {
        render(<AuthModals isOpen={false} onOpenChange={() => {}} />);
        expect(screen.queryByTestId('dialog-root')).not.toBeInTheDocument();
    });
});
