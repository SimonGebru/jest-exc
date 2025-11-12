// js/capitalize.test.js
const { capitalize } = require('./index'); 

describe('capitalize(text)', () => {
  
  it('gör första bokstaven stor (vanligt ord)', () => {
    expect(capitalize('pelle')).toBe('Pelle');
  });

  
  it('fungerar med svenska tecken (å/ä/ö)', () => {
    expect(capitalize('åke')).toBe('Åke');
    expect(capitalize('östen')).toBe('Östen');
  });

  
  it('lämnar redan versal första bokstaven som den är', () => {
    expect(capitalize('Pelle')).toBe('Pelle');
  });

  
  it('returnerar fel vid tom sträng', () => {
    const res = capitalize('');
    expect(typeof res).toBe('string');
    expect(res).toMatch(/^Error:/i);
  });

  
  it('returnerar fel om input inte är en sträng', () => {
    expect(capitalize(123)).toMatch(/^Error:/i);
    expect(capitalize(null)).toMatch(/^Error:/i);
    expect(capitalize(undefined)).toMatch(/^Error:/i);
  });
});