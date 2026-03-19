import CalculatorPage from '../../src/pages/CalculatorPage';

describe('Android Calculator', () => {

  beforeEach(async () => {
    await CalculatorPage.clear();
  });

  it('should compute 2 + 3 = 5', async () => {
    const result = await CalculatorPage.compute('2 + 3');
    expect(result).toBe('5');
  });

  it('should compute 9 - 4 = 5', async () => {
    const result = await CalculatorPage.compute('9 - 4');
    expect(result).toBe('5');
  });

  it('should compute 6 * 7 = 42', async () => {
    const result = await CalculatorPage.compute('6 * 7');
    expect(result).toBe('42');
  });

});