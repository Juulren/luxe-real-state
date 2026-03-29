import { render, screen } from '@testing-library/react'
import FavoritesPage from './page'
import { fetchFavorites, removeFavorite } from '../../../lib/user-actions'

// Mock the actions
jest.mock('../../../lib/user-actions', () => ({
  fetchFavorites: jest.fn(),
  removeFavorite: jest.fn(),
}))

describe('FavoritesPage', () => {
  it('renders the favorites heading', async () => {
    (fetchFavorites as jest.Mock).mockResolvedValue([])
    render(<FavoritesPage />)
    const heading = await screen.findByRole('heading', { name: /my favorites/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders a list of favorite properties', async () => {
    const mockFavs = [
      { id: '1', title: 'Test Property', price: 100000, location: 'Test Loc', images: [], beds: 1, baths: 1, area: 100, status: 'For Sale', badge: 'None', type: 'House' },
    ];
    (fetchFavorites as jest.Mock).mockResolvedValue(mockFavs)
    render(<FavoritesPage />)
    const propertyTitle = await screen.findByText(/test property/i)
    expect(propertyTitle).toBeInTheDocument()
  })

  it('calls removeFavorite when unfavorite button is clicked', async () => {
    const mockFavs = [
      { id: '1', title: 'Test Property', price: 100000, location: 'Test Loc', images: [], beds: 1, baths: 1, area: 100, status: 'For Sale', badge: 'None', type: 'House' },
    ];
    (fetchFavorites as jest.Mock).mockResolvedValue(mockFavs)
    render(<FavoritesPage />)
    
    const unfavoriteButton = await screen.findByLabelText(/remove from favorites/i)
    unfavoriteButton.click()
    
    expect(removeFavorite).toHaveBeenCalledWith('user-1', '1')
  })
})
