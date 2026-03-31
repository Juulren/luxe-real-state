import { render, screen, fireEvent } from '@testing-library/react';
import { PropertyActions } from './property-actions';

// Mock InquiryModal to avoid rendering its internals
jest.mock('./inquiry-modal', () => ({
  InquiryModal: ({ isOpen, type }: { isOpen: boolean; type: string }) => isOpen ? <div data-testid="mock-modal">{type}</div> : null
}));

describe('PropertyActions', () => {
  const propertyId = '1';
  const propertyTitle = 'The Glass Pavilion';

  it('renders both buttons', () => {
    render(<PropertyActions propertyId={propertyId} propertyTitle={propertyTitle} />);
    expect(screen.getByRole('button', { name: /schedule a visit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /contact agent/i })).toBeInTheDocument();
  });

  it('opens Inquiry modal when Contact Agent is clicked', () => {
    render(<PropertyActions propertyId={propertyId} propertyTitle={propertyTitle} />);
    fireEvent.click(screen.getByRole('button', { name: /contact agent/i }));
    
    expect(screen.getByTestId('mock-modal')).toHaveTextContent('Inquiry');
  });

  it('opens Visit modal when Schedule a Visit is clicked', () => {
    render(<PropertyActions propertyId={propertyId} propertyTitle={propertyTitle} />);
    fireEvent.click(screen.getByRole('button', { name: /schedule a visit/i }));
    
    expect(screen.getByTestId('mock-modal')).toHaveTextContent('Visit');
  });
});
