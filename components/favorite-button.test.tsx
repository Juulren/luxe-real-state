import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FavoriteButton } from './favorite-button';
import * as userActions from '../lib/user-actions';

// Mock the user actions
jest.mock('../lib/user-actions');

describe('FavoriteButton', () => {
  const propertyId = '1';
  const userId = 'user123';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with initial favorite status', () => {
    const { unmount } = render(<FavoriteButton propertyId={propertyId} initialIsFavorite={false} userId={userId} />);
    const saveButton = screen.getByRole('button', { name: /save to favorites/i });
    expect(saveButton).toBeInTheDocument();
    expect(saveButton).toHaveAttribute('aria-pressed', 'false');
    unmount();
    
    render(<FavoriteButton propertyId={propertyId} initialIsFavorite={true} userId={userId} />);
    const savedButton = screen.getByRole('button', { name: /remove from favorites/i });
    expect(savedButton).toBeInTheDocument();
    expect(savedButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('toggles from not favorite to favorite when clicked', async () => {
    (userActions.addFavorite as jest.Mock).mockResolvedValue(null);
    
    render(<FavoriteButton propertyId={propertyId} initialIsFavorite={false} userId={userId} />);
    const button = screen.getByRole('button', { name: /save to favorites/i });
    
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(userActions.addFavorite).toHaveBeenCalledWith(userId, propertyId);
    });
    
    expect(screen.getByRole('button', { name: /remove from favorites/i })).toBeInTheDocument();
  });

  it('toggles from favorite to not favorite when clicked', async () => {
    (userActions.removeFavorite as jest.Mock).mockResolvedValue(null);
    
    render(<FavoriteButton propertyId={propertyId} initialIsFavorite={true} userId={userId} />);
    const button = screen.getByRole('button', { name: /remove from favorites/i });
    
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(userActions.removeFavorite).toHaveBeenCalledWith(userId, propertyId);
    });
    
    expect(screen.getByRole('button', { name: /save to favorites/i })).toBeInTheDocument();
  });

  it('shows alert if not logged in', () => {
    window.alert = jest.fn();
    render(<FavoriteButton propertyId={propertyId} initialIsFavorite={false} />);
    const button = screen.getByRole('button', { name: /save to favorites/i });
    
    fireEvent.click(button);
    
    expect(window.alert).toHaveBeenCalledWith('Please log in to save properties.');
    expect(userActions.addFavorite).not.toHaveBeenCalled();
  });
});
