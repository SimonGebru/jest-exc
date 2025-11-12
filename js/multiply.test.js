const {multiply} = require('./index');

describe('multiply (x. y', () => {

    it (' should return the product of two positive numbers', () => {

        const x = 2, y = 5;
        const result = multiply(x, y);
        expect(result).toBe(10);
    });

    it (' should work with negative numbers', () => {
        expect(multiply(-2, 3)).toBe(-6);
    });
    it (' should work with decimal numbers', () => {
        expect(multiply(2.5, 2)).toBe(5);
    });



    it (' should return error if x is not a number (t.ex string)', () => {
        expect(multiply('2', 3)).toMatch(/Error:/i);
    });

    it (' should return error if y is not a number (t.ex null)', () => {
        expect(multiply(2, null)).toMatch(/Error:/i);
    });

    it('should return error if Nan or Infinity', () => {
        expect(multiply(NaN, 3)).toMatch(/Error:/i);
        expect(multiply(2, Infinity)).toMatch(/Error:/i);
      });
    });
