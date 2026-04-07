import { render, screen, fireEvent } from '@testing-library/react';
import { LocationSection } from './LocationSection';
import { useForm, FormProvider } from 'react-hook-form';

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({
    defaultValues: {
      address: ''
    }
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('LocationSection', () => {
    it('renders the address input', () => {
        render(<LocationSection />, { wrapper: Wrapper });
        expect(screen.getByLabelText(/property address/i)).toBeInTheDocument();
    });

    it('renders the map placeholder', () => {
        render(<LocationSection />, { wrapper: Wrapper });
        expect(screen.getByTestId('map-placeholder')).toBeInTheDocument();
    });
});
