import { $ } from '@wdio/globals';
import type { ChainablePromiseElement } from 'webdriverio';

export default class BasePage {

  protected async waitForElement(
    selector: string,
    timeout = 10000
  ): Promise<ChainablePromiseElement> {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout });
    return el;
  }

  protected async tap(selector: string): Promise<void> {
    const el = await this.waitForElement(selector);
    await el.click();
  }

}