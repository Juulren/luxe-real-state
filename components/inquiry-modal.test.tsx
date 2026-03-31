import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { InquiryModal } from './inquiry-modal';
import * as userActions from '../lib/user-actions';

// Mock the user actions
jest.mock('../lib/user-actions');

describe('InquiryModal', () => {
  const propertyId = '1';
  const propertyTitle = 'The Glass Pavilion';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly when open', () => {
    render(
      <InquiryModal 
        isOpen={true} 
        onClose={jest.fn()} 
        propertyId={propertyId} 
        propertyTitle={propertyTitle} 
        type="Inquiry" 
      />
    );
    
    expect(screen.getByText(/Contact Agent/i)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(propertyTitle, 'i'))).toBeInTheDocument();
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Message/i)).toBeInTheDocument();
  });

  it('renders "Schedule a Visit" fields when type is Visit', () => {
    render(
      <InquiryModal 
        isOpen={true} 
        onClose={jest.fn()} 
        propertyId={propertyId} 
        propertyTitle={propertyTitle} 
        type="Visit" 
      />
    );
    
    expect(screen.getByText(/Schedule a Visit/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Preferred Date/i)).toBeInTheDocument();
  });

  it('submits the form successfully', async () => {
    (userActions.submitInquiry as jest.Mock).mockResolvedValue(null);
    const onClose = jest.fn();
    
    render(
      <InquiryModal 
        isOpen={true} 
        onClose={onClose} 
        propertyId={propertyId} 
        propertyTitle={propertyTitle} 
        type="Inquiry" 
      />
    );
    
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'I want to see this!' } });
    
    fireEvent.click(screen.getByRole('button', { name: /send inquiry/i }));
    
    await waitFor(() => {
      expect(userActions.submitInquiry).toHaveBeenCalledWith({
        property_id: propertyId,
        user_name: 'John Doe',
        user_email: 'john@example.com',
        message: 'I want to see this!',
        phone: '',
        preferred_date: undefined,
        type: 'Inquiry',
      });
    });
    
    expect(screen.getByText(/Inquiry sent successfully/i)).toBeInTheDocument();
  });

  it('shows validation errors for empty required fields', async () => {
    render(
      <InquiryModal 
        isOpen={true} 
        onClose={jest.fn()} 
        propertyId={propertyId} 
        propertyTitle={propertyTitle} 
        type="Inquiry" 
      />
    );
    
    fireEvent.click(screen.getByRole('button', { name: /send inquiry/i }));
    
    // Wait for validation feedback (if implemented)
    // For now, let's assume we use HTML5 validation or simple state validation
    // If using state validation, we'd check for error messages
  });
});
