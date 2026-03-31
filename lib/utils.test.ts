import { cn, formatPrice, formatArea } from './utils';

describe('utils', () => {
  describe('cn', () => {
    it('merges tailwind classes', () => {
      expect(cn('bg-red-500', 'text-white')).toBe('bg-red-500 text-white');
      expect(cn('bg-red-500', { 'text-white': true })).toBe('bg-red-500 text-white');
      expect(cn('bg-red-500', { 'text-white': false })).toBe('bg-red-500');
    });
  });

  describe('formatPrice', () => {
    it('formats price in USD', () => {
      expect(formatPrice(1000000)).toBe('$1,000,000');
      expect(formatPrice(5250000)).toBe('$5,250,000');
    });
  });

  describe('formatArea', () => {
    it('formats area in sqft', () => {
      expect(formatArea(4200)).toBe('4,200 sqft');
      expect(formatArea(1500)).toBe('1,500 sqft');
    });
  });
});
