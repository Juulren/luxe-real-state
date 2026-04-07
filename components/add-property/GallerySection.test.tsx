import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { GallerySection } from './GallerySection';

describe('GallerySection', () => {
    beforeAll(() => {
        global.URL.createObjectURL = jest.fn(() => 'mock-url');
    });

    it('renders the upload area', () => {
        render(<GallerySection images={[]} onImagesChange={() => {}} />);
        expect(screen.getByText(/Click to upload or drag and drop/i)).toBeInTheDocument();
    });

    it('displays uploaded images and marks the main one', () => {
        const mockImages = [
            { id: '1', url: 'test1.jpg', isMain: true },
            { id: '2', url: 'test2.jpg', isMain: false },
        ];
        render(<GallerySection images={mockImages} onImagesChange={() => {}} />);
        
        expect(screen.getAllByRole('img')).toHaveLength(2);
        expect(screen.getByText('Main Image')).toBeInTheDocument();
    });

    it('calls onImagesChange when an image is deleted', () => {
        const onImagesChange = jest.fn();
        const mockImages = [
            { id: '1', url: 'test1.jpg', isMain: true },
        ];
        render(<GallerySection images={mockImages} onImagesChange={onImagesChange} />);
        
        const deleteButton = screen.getByLabelText(/delete image/i);
        fireEvent.click(deleteButton);
        
        expect(onImagesChange).toHaveBeenCalledWith([]);
    });

    it('simulates a mock upload process', async () => {
        const onImagesChange = jest.fn();
        render(<GallerySection images={[]} onImagesChange={onImagesChange} />);
        
        const input = screen.getByTestId('image-upload-input');
        const file = new File(['(⌐□_□)'], 'chucknorris.png', { type: 'image/png' });
        
        fireEvent.change(input, { target: { files: [file] } });
        
        // Wait for mock upload to "complete"
        await waitFor(() => {
            expect(onImagesChange).toHaveBeenCalled();
        }, { timeout: 3000 });
    });
});
