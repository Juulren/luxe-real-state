import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ShareButton } from './share-button';

describe('ShareButton', () => {
  const propertyTitle = 'The Glass Pavilion';

  beforeEach(() => {
    // Mock clipboard API
    Object.assign(navigator, {
      clipboard: {
        writeText: jest.fn().mockImplementation(() => Promise.resolve()),
      },
    });
  });

  it('renders correctly', () => {
    render(<ShareButton />);
    expect(screen.getByRole('button', { name: /share/i })).toBeInTheDocument();
  });

  it('copies current URL to clipboard when clicked', async () => {
    render(<ShareButton />);
    const button = screen.getByRole('button', { name: /share/i });
    
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith('http://localhost/');
    });
  });

  it('shows success message after copying', async () => {
    render(<ShareButton />);
    const button = screen.getByRole('button', { name: /share/i });
    
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText(/copied!/i)).toBeInTheDocument();
    });
    
    // Should return to "Share" after 2 seconds
    await waitFor(() => {
      expect(screen.queryByText(/copied!/i)).not.toBeInTheDocument();
      expect(screen.getByText(/share/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});
