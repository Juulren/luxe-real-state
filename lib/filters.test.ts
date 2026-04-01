import { parseFilters, serializeFilters, FilterState } from './filters';

describe('Filter State Schema & URL Sync Logic', () => {
  const defaultFilters: FilterState = {
    location: '',
    minPrice: undefined,
    maxPrice: undefined,
    beds: undefined,
    baths: undefined,
    propertyType: [],
  };

  describe('parseFilters', () => {
    it('should parse empty search params into default filters', () => {
      const params = new URLSearchParams('');
      expect(parseFilters(params)).toEqual(defaultFilters);
    });

    it('should parse location', () => {
      const params = new URLSearchParams('location=San+Francisco');
      expect(parseFilters(params)).toEqual({
        ...defaultFilters,
        location: 'San Francisco',
      });
    });

    it('should parse price range', () => {
      const params = new URLSearchParams('minPrice=100000&maxPrice=500000');
      expect(parseFilters(params)).toEqual({
        ...defaultFilters,
        minPrice: 100000,
        maxPrice: 500000,
      });
    });

    it('should parse beds and baths', () => {
      const params = new URLSearchParams('beds=3&baths=2');
      expect(parseFilters(params)).toEqual({
        ...defaultFilters,
        beds: 3,
        baths: 2,
      });
    });

    it('should parse multiple property types', () => {
      const params = new URLSearchParams('propertyType=House&propertyType=Apartment');
      expect(parseFilters(params)).toEqual({
        ...defaultFilters,
        propertyType: ['House', 'Apartment'],
      });
    });
  });

  describe('serializeFilters', () => {
    it('should serialize empty filters to empty string', () => {
      expect(serializeFilters(defaultFilters)).toBe('');
    });

    it('should serialize location', () => {
      const filters = { ...defaultFilters, location: 'San Francisco' };
      expect(serializeFilters(filters)).toBe('location=San+Francisco');
    });

    it('should serialize price range', () => {
      const filters = { ...defaultFilters, minPrice: 100000, maxPrice: 500000 };
      expect(serializeFilters(filters)).toBe('minPrice=100000&maxPrice=500000');
    });

    it('should serialize beds and baths', () => {
      const filters = { ...defaultFilters, beds: 3, baths: 2 };
      expect(serializeFilters(filters)).toBe('beds=3&baths=2');
    });

    it('should serialize multiple property types', () => {
      const filters = { ...defaultFilters, propertyType: ['House', 'Apartment'] };
      expect(serializeFilters(filters)).toBe('propertyType=House&propertyType=Apartment');
    });
  });
});
