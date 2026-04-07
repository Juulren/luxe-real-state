import { render, screen, fireEvent } from '@testing-library/react';
import { DetailsSection } from './DetailsSection';
import { useForm, FormProvider } from 'react-hook-form';

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({
    defaultValues: {
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      amenities: []
    }
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('DetailsSection', () => {
  it('renders numeric and counter fields', () => {
    render(<DetailsSection />, { wrapper: Wrapper });
    expect(screen.getByLabelText(/area \(m²\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/year built/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/bedrooms-count/i)).toBeInTheDocument();
  });

  it('increments and decrements counters', () => {
    render(<DetailsSection />, { wrapper: Wrapper });
    const incrementBtn = screen.getByLabelText('increment-bedrooms');
    const decrementBtn = screen.getByLabelText('decrement-bedrooms');
    const countDisplay = screen.getByLabelText('bedrooms-count');

    expect(countDisplay).toHaveTextContent('3');
    fireEvent.click(incrementBtn);
    expect(countDisplay).toHaveTextContent('4');
    fireEvent.click(decrementBtn);
    expect(countDisplay).toHaveTextContent('3');
  });

  it('toggles amenities', () => {
    render(<DetailsSection />, { wrapper: Wrapper });
    const poolCheckbox = screen.getByRole('checkbox', { name: /swimming pool/i });
    expect(poolCheckbox).not.toBeChecked();
    fireEvent.click(poolCheckbox);
    expect(poolCheckbox).toBeChecked();
  });
});
