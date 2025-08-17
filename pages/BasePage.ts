import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  protected page: Page;
  protected baseUrl: string;

  constructor(page: Page, baseUrl: string) {
    this.page = page;
    this.baseUrl = baseUrl;
  }

  /**
   * Navigate to a specific path on the base URL
   */
  async navigateTo(path: string = ''): Promise<void> {
    const url = path ? `${this.baseUrl}/${path}` : this.baseUrl;
    console.log(`Navigating to: ${url}`);
    
    try {
      await this.page.goto(url, { 
        waitUntil: 'domcontentloaded',
        timeout: 60000 
      });
      console.log(`Successfully navigated to: ${url}`);
    } catch (error) {
      console.log(`Navigation error: ${error}`);
      throw error;
    }
  }

  /**
   * Wait for page to be loaded
   */
  async waitForPageLoad(): Promise<void> {
    try {
      // Wait for DOM content to be loaded first (this is usually fast)
      await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 });
      console.log('DOM content loaded');
    } catch (error) {
      console.log('DOM load timeout, continuing anyway');
    }
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden
   */
  async waitForElementHidden(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Click on element with retry logic
   */
  async clickWithRetry(locator: Locator, maxRetries: number = 3): Promise<void> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        await locator.click();
        return;
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await this.page.waitForTimeout(1000);
      }
    }
  }

  /**
   * Fill input field with retry logic
   */
  async fillWithRetry(locator: Locator, value: string, maxRetries: number = 3): Promise<void> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        await locator.fill(value);
        return;
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await this.page.waitForTimeout(1000);
      }
    }
  }

  /**
   * Get text content safely
   */
  async getTextContent(locator: Locator): Promise<string> {
    const text = await locator.textContent();
    return text || '';
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      return await locator.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Wait for URL to contain specific text
   */
  async waitForUrlToContain(text: string, timeout: number = 10000): Promise<void> {
    await this.page.waitForFunction(
      () => this.page.url().includes(text),
      { timeout }
    );
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}_${Date.now()}.png` });
  }

  /**
   * Log page information
   */
  async logPageInfo(): Promise<void> {
    const url = await this.getCurrentUrl();
    const title = await this.page.title();
    console.log(`Page: ${title} | URL: ${url}`);
  }
}
