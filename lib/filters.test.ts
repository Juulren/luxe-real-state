import { parseFilters, serializeFilters, applyFilters, FilterState } from './filters';

describe('Filter State Schema & URL Sync Logic', () => {
  const defaultFilters: FilterState = {
    search: '',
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

    it('should parse search query', () => {
      const params = new URLSearchParams('search=Modern+Villa');
      expect(parseFilters(params)).toEqual({
        ...defaultFilters,
        search: 'Modern Villa',
      });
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

    it('should serialize search query', () => {
      const filters = { ...defaultFilters, search: 'Modern Villa' };
      expect(serializeFilters(filters)).toBe('search=Modern+Villa');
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

  describe('applyFilters', () => {
    let mockQuery: any;

    beforeEach(() => {
      mockQuery = {
        ilike: jest.fn().mockReturnThis(),
        gte: jest.fn().mockReturnThis(),
        lte: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        in: jest.fn().mockReturnThis(),
      };
    });

    it('should not apply any filters if they are empty', () => {
      applyFilters(mockQuery, defaultFilters);
      expect(mockQuery.ilike).not.toHaveBeenCalled();
      expect(mockQuery.gte).not.toHaveBeenCalled();
      expect(mockQuery.lte).not.toHaveBeenCalled();
      expect(mockQuery.eq).not.toHaveBeenCalled();
      expect(mockQuery.in).not.toHaveBeenCalled();
    });

    it('should apply search filter', () => {
      applyFilters(mockQuery, { ...defaultFilters, search: 'Modern Villa' });
      expect(mockQuery.ilike).toHaveBeenCalledWith('title', '%Modern Villa%');
    });

    it('should apply location filter', () => {
      applyFilters(mockQuery, { ...defaultFilters, location: 'San Francisco' });
      expect(mockQuery.ilike).toHaveBeenCalledWith('address', '%San Francisco%');
    });

    it('should apply price range filters', () => {
      applyFilters(mockQuery, { ...defaultFilters, minPrice: 100000, maxPrice: 500000 });
      expect(mockQuery.gte).toHaveBeenCalledWith('price', 100000);
      expect(mockQuery.lte).toHaveBeenCalledWith('price', 500000);
    });

    it('should apply beds and baths filters', () => {
      applyFilters(mockQuery, { ...defaultFilters, beds: 3, baths: 2 });
      expect(mockQuery.gte).toHaveBeenCalledWith('beds', 3);
      expect(mockQuery.gte).toHaveBeenCalledWith('baths', 2);
    });

    it('should apply property type filter', () => {
      applyFilters(mockQuery, { ...defaultFilters, propertyType: ['House', 'Apartment'] });
      expect(mockQuery.in).toHaveBeenCalledWith('type', ['House', 'Apartment']);
    });
  });
});
