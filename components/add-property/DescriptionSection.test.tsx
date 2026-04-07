import { render, screen, fireEvent } from '@testing-library/react';
import { DescriptionSection } from './DescriptionSection';
import { useForm, FormProvider } from 'react-hook-form';

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({
    defaultValues: {
      description: ''
    }
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('DescriptionSection', () => {
  it('renders correctly', () => {
    render(<DescriptionSection />, { wrapper: Wrapper });
    expect(screen.getByPlaceholderText(/describe the property features/i)).toBeInTheDocument();
  });

  it('displays character count', () => {
    render(<DescriptionSection />, { wrapper: Wrapper });
    expect(screen.getByText(/0 \/ 2000 characters/i)).toBeInTheDocument();
  });
});
