import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { GallerySection } from './GallerySection';
import { useForm, FormProvider } from 'react-hook-form';

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({
    defaultValues: {
      images: []
    }
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('GallerySection', () => {
    beforeAll(() => {
        global.URL.createObjectURL = jest.fn(() => 'mock-url');
    });

    it('renders the upload area', () => {
        render(<GallerySection />, { wrapper: Wrapper });
        expect(screen.getByText(/Click to upload or drag and drop/i)).toBeInTheDocument();
    });

    it('displays uploaded images and marks the main one', () => {
        const mockImages = [
            { id: '1', url: 'test1.jpg', isMain: true },
            { id: '2', url: 'test2.jpg', isMain: false },
        ];
        
        const InnerWrapper = () => {
          const methods = useForm({
            defaultValues: {
              images: mockImages
            }
          });
          return <FormProvider {...methods}><GallerySection /></FormProvider>;
        };

        render(<InnerWrapper />);
        
        expect(screen.getAllByRole('img')).toHaveLength(2);
        expect(screen.getByText('Main Image')).toBeInTheDocument();
    });

    it('simulates a mock upload process', async () => {
        render(<GallerySection />, { wrapper: Wrapper });
        
        const input = screen.getByTestId('image-upload-input');
        const file = new File(['(⌐□_□)'], 'chucknorris.png', { type: 'image/png' });
        
        fireEvent.change(input, { target: { files: [file] } });
        
        await waitFor(() => {
            expect(screen.getByRole('img')).toBeInTheDocument();
        }, { timeout: 3000 });
    });
});
