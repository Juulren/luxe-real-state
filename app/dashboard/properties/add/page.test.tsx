import { render, screen } from '@testing-library/react'
import AddPropertyPage from './page'

// Mock the child components to simplify the test
jest.mock('@/components/add-property/BasicInfoSection', () => ({
  BasicInfoSection: () => <div data-testid="basic-info-section" />
}))
jest.mock('@/components/add-property/DescriptionSection', () => ({
  DescriptionSection: () => <div data-testid="description-section" />
}))
jest.mock('@/components/add-property/DetailsSection', () => ({
  DetailsSection: () => <div data-testid="details-section" />
}))
jest.mock('@/components/add-property/GallerySection', () => ({
  GallerySection: () => <div data-testid="gallery-section" />
}))
jest.mock('@/components/add-property/LocationSection', () => ({
  LocationSection: () => <div data-testid="location-section" />
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    refresh: jest.fn(),
  }),
}))

describe('AddPropertyPage', () => {
  it('renders the page header', () => {
    render(<AddPropertyPage />)
    expect(screen.getByText(/List New Property/i)).toBeInTheDocument()
  })

  it('renders all sections and actions', () => {
    render(<AddPropertyPage />)
    
    expect(screen.getByTestId('basic-info-section')).toBeInTheDocument()
    expect(screen.getByTestId('description-section')).toBeInTheDocument()
    expect(screen.getByTestId('details-section')).toBeInTheDocument()
    expect(screen.getByTestId('gallery-section')).toBeInTheDocument()
    expect(screen.getByTestId('location-section')).toBeInTheDocument()
    
    // Actions
    expect(screen.getByText(/save draft/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /publish listing/i })).toBeInTheDocument()
  })
})
