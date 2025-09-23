import { addNumbers } from '../src/index';

describe('addNumbers function', () => {
  it('should correctly add two integers', () => {
    expect(addNumbers(5, 3)).toEqual(8);
  });

  it('should correctly add two floating-point numbers', () => {
    expect(addNumbers(2.5, 3.7)).toBeCloseTo(6.2);
  });

  it('should correctly add an integer and a floating-point number', () => {
    expect(addNumbers(10, 4.2)).toBeCloseTo(14.2);
  });

  it('should handle negative numbers', () => {
    expect(addNumbers(-5, 3)).toEqual(-2);
  });

  it('should handle zero values', () => {
    expect(addNumbers(0, 5)).toEqual(5);
    expect(addNumbers(0, 0)).toEqual(0);
  });
});