import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  // Locators
  private readonly goToDashboardButton: Locator;
  private readonly doThisLaterButton: Locator;
  private readonly closeButton: Locator;
  private readonly connectionsLink: Locator;
  private readonly dashboardContainer: Locator;

  constructor(page: Page, baseUrl: string) {
    super(page, baseUrl);
    
    // Initialize locators
    this.goToDashboardButton = this.page.locator("//span[normalize-space()='Go to dashboard']");
    this.doThisLaterButton = this.page.locator("//*[contains(text(),'do this later')]");
    this.closeButton = this.page.locator("//button[@data-action='close']");
    this.connectionsLink = this.page.locator("//span[normalize-space()='Connections']");
    this.dashboardContainer = this.page.locator('//div[contains(@class, "dashboard") or contains(@class, "Dashboard")]');
  }

  /**
   * Navigate to dashboard - following exact steps from original test
   */
  async navigateToDashboard(): Promise<void> {
    try {
      // Step 5: Handle pop-up (do this later) - exactly as in original test
      console.log('Handling pop-up (do this later)...');
      await this.handlePopup();
      
      // Step 6: Navigate to the dashboard - exactly as in original test
      console.log('Navigating to the dashboard...');
      await this.clickGoToDashboard();
      
      console.log('Dashboard navigation completed');
    } catch (error) {
      console.log('Dashboard navigation failed:', error);
      throw error;
    }
  }

  /**
   * Handle popup if it appears - exactly as in original test
   */
  private async handlePopup(): Promise<void> {
    try {
      // Step 5: Handle pop-up (do this later) - exactly as in original test
      await this.page.locator("//*[contains(text(),'do this later')]").click();
      console.log('Popup handled successfully');
    } catch (error) {
      console.log('No popup found or error handling popup:', error);
    }
  }

  /**
   * Click go to dashboard button - exactly as in original test
   */
  private async clickGoToDashboard(): Promise<void> {
    // Step 6: Navigate to the dashboard - exactly as in original test
    await this.page.locator("//span[normalize-space()='Go to dashboard']").click();
    console.log('Dashboard button clicked');
  }

  /**
   * Check if already on dashboard
   */
  private async checkIfAlreadyOnDashboard(): Promise<void> {
    const currentUrl = await this.getCurrentUrl();
    if (currentUrl.includes('dashboard') || currentUrl.includes('app.rudderstack.com')) {
      console.log('Already on dashboard or main app page');
    } else {
      throw new Error('Could not navigate to dashboard and not already there');
    }
  }

  /**
   * Close any popup or modal elements - exactly as in original test
   */
  async closePopupOrModal(): Promise<void> {
    try {
      // Step 7: Close any introductory or modal elements - exactly as in original test
      console.log('Closing any introductory or modal elements...');
      await this.page.locator("//button[@data-action='close']").click();
      console.log('Popup/modal closed successfully');
    } catch (error) {
      console.log('No popup/modal found to close:', error);
    }
  }

  /**
   * Navigate to connections section - exactly as in original test
   */
  async navigateToConnections(): Promise<void> {
    // Step 8: Navigate to the Connections section - exactly as in original test
    console.log('Navigating to the Connections section...');
    await this.page.locator("//span[normalize-space()='Connections']").click();
    console.log('Navigated to Connections section');
  }

  /**
   * Check if dashboard is loaded
   */
  async isDashboardLoaded(): Promise<boolean> {
    try {
      await this.waitForElement(this.dashboardContainer, 5000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait for dashboard to be fully loaded
   */
  async waitForDashboardLoad(): Promise<void> {
    await this.waitForPageLoad();
    await this.isDashboardLoaded();
    console.log('Dashboard fully loaded');
  }

  /**
   * Take dashboard screenshot
   */
  async takeDashboardScreenshot(): Promise<void> {
    await this.takeScreenshot('dashboard');
  }
}
