import { render, screen } from '@testing-library/react';
import { AccountPreferences } from './account-preferences';

describe('AccountPreferences', () => {
  it('renders the preferences form', () => {
    render(<AccountPreferences email="test@example.com" />);
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/language/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/currency/i)).toBeInTheDocument();
  });

  it('displays the correct email', () => {
    render(<AccountPreferences email="user@test.com" />);
    expect(screen.getByDisplayValue('user@test.com')).toBeInTheDocument();
  });
});
