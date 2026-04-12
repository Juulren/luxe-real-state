import { render, screen } from '@testing-library/react';
import PropertyDetailsPage, { generateMetadata } from './page';
import * as userActions from '../../../lib/user-actions';
import { mockProperties } from '../../../lib/mock-data';
import { createServerSupabaseClient, createClient } from '@/lib/supabase';

// Mock the user actions
jest.mock('../../../lib/user-actions');

// Mock Supabase clients
jest.mock('@/lib/supabase', () => ({
  createServerSupabaseClient: jest.fn(),
  createClient: jest.fn(),
}));

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  useSearchParams: jest.fn().mockReturnValue(new URLSearchParams()),
  useRouter: jest.fn().mockReturnValue({
    push: jest.fn(),
    refresh: jest.fn(),
  }),
}));

describe('PropertyDetailsPage', () => {
  const mockProperty = mockProperties[0];

  beforeEach(() => {
    jest.clearAllMocks();
    (createServerSupabaseClient as jest.Mock).mockResolvedValue({
      auth: {
        getUser: jest.fn().mockResolvedValue({ data: { user: null } }),
      },
    });
    (createClient as jest.Mock).mockReturnValue({
      auth: {
        getSession: jest.fn().mockResolvedValue({ data: { session: null } }),
        onAuthStateChange: jest.fn().mockReturnValue({ data: { subscription: { unsubscribe: jest.fn() } } }),
      }
    });
  });

  describe('generateMetadata', () => {
    it('should return correct metadata when property exists', async () => {
      (userActions.fetchPropertyById as jest.Mock).mockResolvedValue(mockProperty);

      const metadata = await generateMetadata({ params: Promise.resolve({ id: '1' }) });

      expect(metadata).toEqual({
        title: `${mockProperty.title} | LuxeEstate`,
        description: `View details for ${mockProperty.title} located in ${mockProperty.location}.`,
      });
    });
  });

  describe('Page Component', () => {
    it('should render property details when property exists', async () => {
      (userActions.fetchPropertyById as jest.Mock).mockResolvedValue(mockProperty);
      (userActions.fetchFavorites as jest.Mock).mockResolvedValue([]);

      const Page = await PropertyDetailsPage({ params: Promise.resolve({ id: '1' }) });
      render(Page);

      expect(screen.getByText(mockProperty.title)).toBeInTheDocument();
      expect(screen.getByText(mockProperty.location)).toBeInTheDocument();
      expect(screen.getByText(/\$5,250,000/)).toBeInTheDocument();
      expect(screen.getByText(mockProperty.beds.toString())).toBeInTheDocument();
      expect(screen.getByText(mockProperty.baths.toString())).toBeInTheDocument();
      expect(screen.getByText(mockProperty.description)).toBeInTheDocument();
    });

    it('should render "Property Not Found" when property does not exist', async () => {
      (userActions.fetchPropertyById as jest.Mock).mockResolvedValue(null);

      const Page = await PropertyDetailsPage({ params: Promise.resolve({ id: '999' }) });
      render(Page);

      expect(screen.getByText(/property not found/i)).toBeInTheDocument();
    });
  });
});
