import { render, screen } from '@testing-library/react';
import CompleteProfilePage from './page';

jest.mock('./actions', () => ({
    completeProfile: jest.fn(),
}));

// Mock Radix UI Select components which can be tricky in JSDOM
jest.mock('@/components/ui/select', () => ({
    Select: ({ children, onValueChange, value, name }: any) => (
        <select 
            value={value} 
            name={name} 
            onChange={(e) => onValueChange?.(e.target.value)}
            data-testid="mock-select"
        >
            {children}
        </select>
    ),
    SelectContent: ({ children }: any) => <>{children}</>,
    SelectItem: ({ children, value }: any) => <option value={value}>{children}</option>,
    SelectTrigger: ({ children }: any) => <>{children}</>,
    SelectValue: ({ placeholder }: any) => <option disabled>{placeholder}</option>,
}));

describe('Complete Profile Page', () => {
    it('renders the title and description', () => {
        render(<CompleteProfilePage />);
        expect(screen.getByText('Complete Your Profile')).toBeInTheDocument();
        expect(screen.getByText(/Please provide a few more details/i)).toBeInTheDocument();
    });

    it('renders the form fields', () => {
        render(<CompleteProfilePage />);
        expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
        expect(screen.getByTestId('mock-select')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Finish Setting Up/i })).toBeInTheDocument();
    });
});
