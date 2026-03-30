import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import FavoritesPage from './page'
import { fetchFavorites, removeFavorite } from '../../../lib/user-actions'
import '@testing-library/jest-dom'

// Mock the user-actions module
jest.mock('../../../lib/user-actions', () => ({
  fetchFavorites: jest.fn(),
  removeFavorite: jest.fn(),
}))

const mockProperties = [
  {
    id: '1',
    title: 'Modern Apartment',
    price: 1200,
    location: '123 Main St',
    beds: 2,
    baths: 2,
    area: 1200,
    images: ['/properties/placeholder.svg'],
    type: 'Apartment' as const,
    status: 'For Rent' as const,
    badge: 'None' as const,
  },
]

describe('FavoritesPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders the page title and description', async () => {
    (fetchFavorites as jest.Mock).mockResolvedValue([])
    render(<FavoritesPage />)
    
    expect(screen.getByText(/loading your favorites/i)).toBeInTheDocument()
    
    await waitFor(() => {
      expect(screen.getByText(/my favorites/i)).toBeInTheDocument()
      expect(screen.getByText(/manage the properties you've saved for later/i)).toBeInTheDocument()
    })
  })

  it('renders favorites when they exist', async () => {
    (fetchFavorites as jest.Mock).mockResolvedValue(mockProperties)
    render(<FavoritesPage />)

    await waitFor(() => {
      expect(screen.getByText('Modern Apartment')).toBeInTheDocument()
    })
  })

  it('renders empty state when no favorites exist', async () => {
    (fetchFavorites as jest.Mock).mockResolvedValue([])
    render(<FavoritesPage />)

    await waitFor(() => {
      expect(screen.getByText(/no favorites yet/i)).toBeInTheDocument()
      expect(screen.getByText(/browse properties/i)).toBeInTheDocument()
    })
  })

  it('handles removal of a favorite', async () => {
    (fetchFavorites as jest.Mock).mockResolvedValue(mockProperties);
    (removeFavorite as jest.Mock).mockResolvedValue(null)
    
    render(<FavoritesPage />)

    await waitFor(() => {
      expect(screen.getByText('Modern Apartment')).toBeInTheDocument()
    })

    const unfavoriteButton = screen.getByLabelText(/remove from favorites/i)
    fireEvent.click(unfavoriteButton)

    await waitFor(() => {
      expect(removeFavorite).toHaveBeenCalledWith('user-1', '1')
      expect(screen.queryByText('Modern Apartment')).not.toBeInTheDocument()
      expect(screen.getByText(/property removed from favorites/i)).toBeInTheDocument()
    })
  })
})
