// test/specs/calculator.spec.ts
describe('Android Calculator', () => {

  beforeEach(async () => {
    // Clear any previous result before each test
    const clearBtn = await $('~clear');
    if (await clearBtn.isDisplayed()) {
      await clearBtn.click();
    }
  });

  it('should compute 2 + 3 = 5', async () => {
    await $('~2').click();
    await $('~plus').click();
    await $('~3').click();
    await $('~equals').click();

    const result = await $('id=com.google.android.calculator:id/result_final');
    await expect(result).toHaveText('5');
  });

  it('should compute 9 - 4 = 5', async () => {
    await $('~9').click();
    await $('~minus').click();
    await $('~4').click();
    await $('~equals').click();

    const result = await $('id=com.google.android.calculator:id/result_final');
    await expect(result).toHaveText('5');
  });

  it('should compute 6 × 7 = 42', async () => {
    await $('~6').click();
    await $('~multiply').click();
    await $('~7').click();
    await $('~equals').click();

    const result = await $('id=com.google.android.calculator:id/result_final');
    await expect(result).toHaveText('42');
  });

});