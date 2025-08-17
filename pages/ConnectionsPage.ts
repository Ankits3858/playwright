import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ConnectionsPage extends BasePage {
  // Locators
  private readonly dataPlaneValueElement: Locator;
  private readonly keyValueElement: Locator;
  private readonly testWebhookLink: Locator;
  private readonly eventsTab: Locator;
  private readonly deliveredStatusElement: Locator;
  private readonly failedStatusElement: Locator;
  private readonly connectionsContainer: Locator;

  constructor(page: Page, baseUrl: string) {
    super(page, baseUrl);
    
    // Initialize locators
    this.dataPlaneValueElement = this.page.locator('//div[@class="sc-hHvloA dASOzL"]');
    this.keyValueElement = this.page.locator('(//span[@class="sc-kDnyiN kWZpvc text-ellipsis"])[2]');
    this.testWebhookLink = this.page.locator("//span[contains(text(),'testWebhook')]");
    this.eventsTab = this.page.locator("//div[contains(text(),'Events')]");
    this.deliveredStatusElement = this.page.locator('(//h2[@class="sc-gKHVrV kFyvFM"])[1]');
    this.failedStatusElement = this.page.locator('(//h2[@class="sc-gKHVrV kFyvFM"])[2]');
    this.connectionsContainer = this.page.locator('//div[contains(@class, "connections") or contains(@class, "Connections")]');
  }

  /**
   * Wait for connections page to load - exactly as in original test
   */
  async waitForConnectionsPageLoad(): Promise<void> {
    // Step 9: Wait for page elements to load - exactly as in original test
    console.log('Waiting for page elements to load...');
    await this.page.waitForTimeout(7000);
    console.log('Connections page loaded successfully');
  }

  /**
   * Get data plane value - exactly as in original test
   */
  async getDataPlaneValue(): Promise<string> {
    // Step 10: Get the Data plane value - exactly as in original test
    console.log('Retrieving Data plane value...');
    const data_plane_value = await this.page.locator('//div[@class="sc-hHvloA dASOzL"]').textContent();
    console.log('Data plane value:', data_plane_value);
    return data_plane_value || '';
  }

  /**
   * Get key value - exactly as in original test
   */
  async getKeyValue(): Promise<string> {
    // Step 11: Retrieve the key value from the second span element and log it - exactly as in original test
    console.log('Retrieving key value from the page...');
    const keyValue = await this.page.locator('(//span[@class="sc-kDnyiN kWZpvc text-ellipsis"])[2]').textContent();
    console.log('Key value:', keyValue);
    return keyValue || '';
  }

  /**
   * Click on testWebhook link - exactly as in original test
   */
  async clickTestWebhookLink(): Promise<void> {
    // Step 16: Interact with the page to get status values - exactly as in original test
    console.log('Clicking on the testWebhook link...');
    await this.page.locator("//span[contains(text(),'testWebhook')]").click();
    console.log('TestWebhook link clicked');
  }

  /**
   * Click on Events tab - exactly as in original test
   */
  async clickEventsTab(): Promise<void> {
    // Step 16: Interact with the page to get status values - exactly as in original test
    console.log('Clicking on the Events tab...');
    await this.page.locator("//div[contains(text(),'Events')]").click();
    console.log('Events tab clicked');
  }

  /**
   * Get delivered status - exactly as in original test
   */
  async getDeliveredStatus(): Promise<string> {
    // Step 17: Retrieve and log the delivered and failed statuses - exactly as in original test
    console.log('Retrieving delivered and failed statuses...');
    const deliveredStatus = await this.page.locator('(//h2[@class="sc-gKHVrV kFyvFM"])[1]').textContent();
    console.log('Delivered Status:', deliveredStatus);
    return deliveredStatus || '';
  }

  /**
   * Get failed status - exactly as in original test
   */
  async getFailedStatus(): Promise<string> {
    // Step 17: Retrieve and log the delivered and failed statuses - exactly as in original test
    const failedStatus = await this.page.locator('(//h2[@class="sc-gKHVrV kFyvFM"])[2]').textContent();
    console.log('Failed Status:', failedStatus);
    return failedStatus || '';
  }

  /**
   * Get both statuses
   */
  async getStatuses(): Promise<{ delivered: string; failed: string }> {
    const delivered = await this.getDeliveredStatus();
    const failed = await this.getFailedStatus();
    return { delivered, failed };
  }

  /**
   * Check if connections page is loaded
   */
  async isConnectionsPageLoaded(): Promise<boolean> {
    try {
      await this.waitForElement(this.connectionsContainer, 5000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait for connections page to be fully loaded
   */
  async waitForConnectionsPageFullyLoaded(): Promise<void> {
    await this.waitForPageLoad();
    await this.waitForConnectionsPageLoad();
    console.log('Connections page fully loaded');
  }

  /**
   * Take connections page screenshot
   */
  async takeConnectionsPageScreenshot(): Promise<void> {
    await this.takeScreenshot('connections_page');
  }

  /**
   * Validate connections page elements
   */
  async validateConnectionsPageElements(): Promise<boolean> {
    try {
      const dataPlaneVisible = await this.isElementVisible(this.dataPlaneValueElement);
      const keyValueVisible = await this.isElementVisible(this.keyValueElement);
      const testWebhookVisible = await this.isElementVisible(this.testWebhookLink);
      
      console.log('Connections page elements validation:', {
        dataPlaneVisible,
        keyValueVisible,
        testWebhookVisible
      });
      
      return dataPlaneVisible && keyValueVisible && testWebhookVisible;
    } catch (error) {
      console.error('Error validating connections page elements:', error);
      return false;
    }
  }
}
