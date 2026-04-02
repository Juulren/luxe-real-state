import { render, screen } from '@testing-library/react';
import ProfilePage from './page';

describe('Profile Page', () => {
    it('renders the profile header title', () => {
        render(<ProfilePage />);
        const heading = screen.getByRole('heading', { name: /user profile/i });
        expect(heading).toBeInTheDocument();
    });
});
