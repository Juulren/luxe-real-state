import { render, screen, fireEvent } from '@testing-library/react';
import { PropertyGallery } from './property-gallery';

describe('PropertyGallery', () => {
  const images = [
    'https://example.com/image1.jpg',
    'https://example.com/image2.jpg',
    'https://example.com/image3.jpg',
  ];

  it('renders the first image as the main image by default', () => {
    render(<PropertyGallery images={images} title="Test Property" />);
    
    const mainImage = screen.getByAltText('Test Property - Image 1');
    expect(mainImage).toBeInTheDocument();
    expect(mainImage).toHaveAttribute('src', expect.stringContaining(encodeURIComponent(images[0])));
  });

  it('renders all thumbnails', () => {
    render(<PropertyGallery images={images} title="Test Property" />);
    
    images.forEach((_, index) => {
      const thumbnail = screen.getByAltText(`Thumbnail ${index + 1}`);
      expect(thumbnail).toBeInTheDocument();
    });
  });

  it('changes the main image when a thumbnail is clicked', () => {
    render(<PropertyGallery images={images} title="Test Property" />);
    
    const secondThumbnail = screen.getByAltText('Thumbnail 2');
    fireEvent.click(secondThumbnail);
    
    const mainImage = screen.getByAltText('Test Property - Image 2');
    expect(mainImage).toBeInTheDocument();
    expect(mainImage).toHaveAttribute('src', expect.stringContaining(encodeURIComponent(images[1])));
  });

  it('renders a placeholder if no images are provided', () => {
    render(<PropertyGallery images={[]} title="Test Property" />);
    
    const placeholder = screen.getByAltText('Property Placeholder');
    expect(placeholder).toBeInTheDocument();
  });
});
