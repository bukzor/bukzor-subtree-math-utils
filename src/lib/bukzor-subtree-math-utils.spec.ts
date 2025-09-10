import { add, subtract, multiply, divide, power, sqrt } from './bukzor-subtree-math-utils';

describe('Math Utils', () => {
  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('should add negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    it('should add zero', () => {
      expect(add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    it('should handle negative results', () => {
      expect(subtract(3, 5)).toBe(-2);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(multiply(3, 4)).toBe(12);
    });

    it('should handle zero multiplication', () => {
      expect(multiply(5, 0)).toBe(0);
    });

    it('should handle negative numbers', () => {
      expect(multiply(-2, 3)).toBe(-6);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      expect(divide(12, 3)).toBe(4);
    });

    it('should handle decimal results', () => {
      expect(divide(5, 2)).toBe(2.5);
    });

    it('should throw error on division by zero', () => {
      expect(() => divide(5, 0)).toThrow('Division by zero is not allowed');
    });
  });

  describe('power', () => {
    it('should calculate power correctly', () => {
      expect(power(2, 3)).toBe(8);
    });

    it('should handle power of zero', () => {
      expect(power(5, 0)).toBe(1);
    });
  });

  describe('sqrt', () => {
    it('should calculate square root correctly', () => {
      expect(sqrt(9)).toBe(3);
    });

    it('should handle square root of zero', () => {
      expect(sqrt(0)).toBe(0);
    });

    it('should throw error for negative numbers', () => {
      expect(() => sqrt(-4)).toThrow('Square root of negative number is not allowed');
    });
  });
});
