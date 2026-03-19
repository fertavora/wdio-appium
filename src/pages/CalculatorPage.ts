import { $ } from '@wdio/globals';
import type { ChainablePromiseElement } from 'webdriverio';
import BasePage from './BasePage';

class CalculatorPage extends BasePage {

  // --- Selectors ---
  private get result(): ChainablePromiseElement {
    return $('id=com.google.android.calculator:id/result_final');
  }

  // --- Actions ---
  async clear(): Promise<void> {
    const clearBtn = await $('~clear');
    if (await clearBtn.isDisplayed()) {
      await clearBtn.click();
    }
  }

  async tap(key: string): Promise<void> {
    await $(`~${key}`).click();
  }

  async getResult(): Promise<string> {
    const el = await this.result;
    await el.waitForDisplayed({ timeout: 5000 });
    return el.getText();
  }

  async compute(expression: string): Promise<string> {
    // expression format: '2 + 3', '9 - 4', '6 * 7'
    const [a, operator, b] = expression.split(' ');

    const operatorMap: Record<string, string> = {
      '+': 'plus',
      '-': 'minus',
      '*': 'multiply',
      '/': 'divide',
    };

    await this.tap(a);
    await this.tap(operatorMap[operator]);
    await this.tap(b);
    await this.tap('equals');

    return this.getResult();
  }

}

export default new CalculatorPage();