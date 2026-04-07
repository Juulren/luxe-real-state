import { render, screen } from '@testing-library/react';
import AddPropertyPage from './page';

// Mock the child components to simplify testing
jest.mock('@/components/add-property/BasicInfoSection', () => ({
    BasicInfoSection: () => <div data-testid="basic-info-section" />
}));
jest.mock('@/components/add-property/DescriptionSection', () => ({
    DescriptionSection: () => <div data-testid="description-section" />
}));
jest.mock('@/components/add-property/DetailsSection', () => ({
    DetailsSection: () => <div data-testid="details-section" />
}));
jest.mock('@/components/add-property/GallerySection', () => ({
    GallerySection: () => <div data-testid="gallery-section" />
}));
jest.mock('@/components/add-property/LocationSection', () => ({
    LocationSection: () => <div data-testid="location-section" />
}));

describe('AddPropertyPage', () => {
    it('renders all sections and actions', () => {
        render(<AddPropertyPage />);
        
        expect(screen.getByTestId('basic-info-section')).toBeInTheDocument();
        expect(screen.getByTestId('description-section')).toBeInTheDocument();
        expect(screen.getByTestId('details-section')).toBeInTheDocument();
        expect(screen.getByTestId('gallery-section')).toBeInTheDocument();
        expect(screen.getByTestId('location-section')).toBeInTheDocument();
        
        expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /save property/i })).toBeInTheDocument();
    });
});
