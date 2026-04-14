import { renderHook, act } from '@testing-library/react';
import { useFilters } from './use-filters';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
  usePathname: jest.fn(),
}));

describe('useFilters Hook', () => {
  let mockRouter: { replace: jest.Mock; push: jest.Mock };
  let mockSearchParams: URLSearchParams;
  let mockPathname: string;

  beforeEach(() => {
    mockRouter = {
      replace: jest.fn(),
      push: jest.fn(),
    };
    mockSearchParams = new URLSearchParams('');
    mockPathname = '/test';

    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (useSearchParams as jest.Mock).mockReturnValue(mockSearchParams);
    (usePathname as jest.Mock).mockReturnValue(mockPathname);
    
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  it('should initialize with default filters when no search params', () => {
    const { result } = renderHook(() => useFilters());
    expect(result.current.filters).toEqual({
      search: '',
      location: '',
      minPrice: undefined,
      maxPrice: undefined,
      beds: undefined,
      baths: undefined,
      propertyType: [],
    });
  });

  it('should initialize with filters from URL', () => {
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams('search=Villa&location=London&minPrice=100000'));
    const { result } = renderHook(() => useFilters());
    expect(result.current.filters.search).toBe('Villa');
    expect(result.current.filters.location).toBe('London');
    expect(result.current.filters.minPrice).toBe(100000);
  });

  it('should update filters and URL immediately for non-debounced fields', () => {
    const { result } = renderHook(() => useFilters());
    
    act(() => {
      result.current.setFilters({ minPrice: 200000 });
    });

    expect(result.current.filters.minPrice).toBe(200000);
    expect(mockRouter.replace).toHaveBeenCalledWith('/test?minPrice=200000', { scroll: false });
  });

  it('should debounce search updates', () => {
    const { result } = renderHook(() => useFilters());
    
    act(() => {
      result.current.setFilters({ search: 'Modern Villa' });
    });

    // Should update state immediately but NOT the URL
    expect(result.current.filters.search).toBe('Modern Villa');
    expect(mockRouter.replace).not.toHaveBeenCalled();

    // Fast-forward time
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(mockRouter.replace).toHaveBeenCalledWith('/test?search=Modern+Villa', { scroll: false });
  });

  it('should debounce location updates', () => {
    const { result } = renderHook(() => useFilters());
    
    act(() => {
      result.current.setFilters({ location: 'New York' });
    });

    // Should update state immediately but NOT the URL
    expect(result.current.filters.location).toBe('New York');
    expect(mockRouter.replace).not.toHaveBeenCalled();

    // Fast-forward time
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(mockRouter.replace).toHaveBeenCalledWith('/test?location=New+York', { scroll: false });
  });

  it('should clear all filters', () => {
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams('search=Villa&location=London&minPrice=100000'));
    const { result } = renderHook(() => useFilters());
    
    act(() => {
      result.current.clearFilters();
    });

    expect(result.current.filters).toEqual({
      search: '',
      location: '',
      minPrice: undefined,
      maxPrice: undefined,
      beds: undefined,
      baths: undefined,
      propertyType: [],
    });
    expect(mockRouter.replace).toHaveBeenCalledWith('/test', { scroll: false });
  });

  it('should update state when search params change externally', () => {
    const { result, rerender } = renderHook(() => useFilters());
    
    expect(result.current.filters.location).toBe('');

    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams('location=Paris'));
    rerender();

    expect(result.current.filters.location).toBe('Paris');
  });

  it('should navigate to target path when submitFilters is called', () => {
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams('search=Villa&location=Berlin'));
    const { result } = renderHook(() => useFilters());
    
    act(() => {
      result.current.submitFilters('/properties');
    });

    expect(mockRouter.push).toHaveBeenCalledWith('/properties?search=Villa&location=Berlin');
  });
});
