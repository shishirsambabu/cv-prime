import { exportFileName } from '@/lib/exportFileName';

describe('exportFileName', () => {
  it.each([
    ['Asha Rao', 'QA Test CV', 'Asha_Rao_Resume'],
    ['  Priya   K.  Sharma ', null, 'Priya_K._Sharma_Resume'],
    ['प्रिया शर्मा', null, 'प्रिया_शर्मा_Resume'],
    ['A/B: "C"', null, 'A_B_C_Resume'],
    ['', 'Product manager at Acme', 'Product_manager_at_Acme'],
    [' ', null, 'Resume'],
  ])('%j with CV title %j gives %j', (name, title, expected) => {
    expect(exportFileName(name, title)).toBe(expected);
  });
});
