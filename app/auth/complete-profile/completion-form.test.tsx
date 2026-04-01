import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CompletionForm } from './completion-form';
import { completeProfile } from './actions';

jest.mock('./actions', () => ({
    completeProfile: jest.fn(),
}));

// Mock the field components since they use client-side hooks and complex logic
jest.mock('@/components/ui/field', () => ({
    Field: ({ children }: any) => <div data-testid="field">{children}</div>,
    FieldLabel: ({ children, htmlFor }: any) => <label htmlFor={htmlFor}>{children}</label>,
    FieldGroup: ({ children }: any) => <div>{children}</div>,
    FieldError: ({ children }: any) => <div role="alert">{children}</div>,
}));

jest.mock('@/components/ui/select', () => ({
    Select: ({ children, onValueChange, value, name }: any) => (
        <select 
            value={value} 
            name={name} 
            onChange={(e) => onValueChange?.(e.target.value)}
            data-testid="mock-select"
            id="role"
        >
            {children}
        </select>
    ),
    SelectContent: ({ children }: any) => <>{children}</>,
    SelectItem: ({ children, value }: any) => <option value={value}>{children}</option>,
    SelectTrigger: ({ children }: any) => <>{children}</>,
    SelectValue: ({ placeholder }: any) => <option disabled>{placeholder}</option>,
}));

describe('CompletionForm', () => {
    it('renders all fields', () => {
        render(<CompletionForm />);
        expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/I am a.../i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Finish Setting Up/i })).toBeInTheDocument();
    });

    it('shows validation error when full name is empty', async () => {
        render(<CompletionForm />);
        
        fireEvent.click(screen.getByRole('button', { name: /Finish Setting Up/i }));

        await waitFor(() => {
            expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();
        });
    });

    it('calls completeProfile with form data when valid', async () => {
        render(<CompletionForm />);
        
        fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByTestId('mock-select'), { target: { value: 'Agent' } });
        
        fireEvent.click(screen.getByRole('button', { name: /Finish Setting Up/i }));

        await waitFor(() => {
            expect(completeProfile).toHaveBeenCalled();
        });
        
        const callArgs = (completeProfile as jest.Mock).mock.calls[0][0];
        expect(callArgs.get('fullName')).toBe('John Doe');
        expect(callArgs.get('role')).toBe('Agent');
    });
});
