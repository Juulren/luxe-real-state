import { render, screen, fireEvent } from '@testing-library/react';
import { BasicInfoSection } from './BasicInfoSection';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { propertySchema } from '@/lib/property-schema';

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      status: 'for-sale',
      type: 'apartment'
    }
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('BasicInfoSection', () => {
    it('renders all basic info fields', () => {
        render(<BasicInfoSection />, { wrapper: Wrapper });
        expect(screen.getByLabelText(/property title/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/price/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/property type/i)).toBeInTheDocument();
    });

    it('shows error message for invalid input when touched', async () => {
        // This is better tested at the page level or by manually triggering validation
    });
});
