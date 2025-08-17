import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { chromium, APIRequestContext } from '@playwright/test';
import { CustomWorld } from './world';
import { EnvironmentManager } from '../../config/environment';

let browser: any;

BeforeAll(async function () {
  try {
    // Initialize environment configuration
    const envManager = EnvironmentManager.getInstance();
    const browserConfig = envManager.getBrowserConfig();
    
    browser = await chromium.launch({ 
      headless: browserConfig.headless,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    console.log('Browser launched successfully');
  } catch (error) {
    console.error('Error launching browser:', error);
    throw error;
  }
});

Before(async function (this: CustomWorld) {
  try {
    // Get environment configuration
    this.environmentManager = EnvironmentManager.getInstance();
    const browserConfig = this.environmentManager.getBrowserConfig();
    
    // Create a fresh browser context for each scenario
    this.context = await browser.newContext({
      viewport: { 
        width: browserConfig.viewport.width, 
        height: browserConfig.viewport.height 
      },
    });
    
    // Create a new page in the context
    this.page = await this.context!.newPage();
    
    // Create API request context
    this.request = this.context!.request;
    
    // Initialize page objects
    const baseUrl = this.environmentManager.getBaseUrl();
    this.loginPage = new (await import('../../pages/LoginPage')).LoginPage(this.page, baseUrl);
    this.dashboardPage = new (await import('../../pages/DashboardPage')).DashboardPage(this.page, baseUrl);
    this.connectionsPage = new (await import('../../pages/ConnectionsPage')).ConnectionsPage(this.page, baseUrl);
    
    // Initialize services
    this.apiService = new (await import('../../services/APIService')).APIService(this.request!);
    
    console.log(`Initialized test environment: ${this.environmentManager.getConfig().baseUrl}`);
  } catch (error) {
    console.error('Error in Before hook:', error);
    throw error;
  }
});

After(async function (this: CustomWorld) {
  try {
    // Add a small delay to ensure step execution is complete
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Close the page and context after each scenario
    if (this.page) {
      await this.page.close();
    }
    if (this.context) {
      await this.context.close();
    }
  } catch (error) {
    console.error('Error in After hook:', error);
  }
});

AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});
