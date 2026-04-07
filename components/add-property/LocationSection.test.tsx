import { render, screen, fireEvent } from '@testing-library/react';
import { LocationSection } from './LocationSection';

describe('LocationSection', () => {
    it('renders the address input', () => {
        render(<LocationSection address="" onAddressChange={() => {}} />);
        expect(screen.getByLabelText(/property address/i)).toBeInTheDocument();
    });

    it('calls onAddressChange when input changes', () => {
        const onAddressChange = jest.fn();
        render(<LocationSection address="" onAddressChange={onAddressChange} />);
        
        const input = screen.getByLabelText(/property address/i);
        fireEvent.change(input, { target: { value: '123 Main St' } });
        
        expect(onAddressChange).toHaveBeenCalledWith('123 Main St');
    });

    it('renders the map placeholder', () => {
        render(<LocationSection address="123 Main St" onAddressChange={() => {}} />);
        expect(screen.getByTestId('map-placeholder')).toBeInTheDocument();
        expect(screen.getByText(/123 Main St/i)).toBeInTheDocument();
    });
});
