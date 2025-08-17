import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Locators
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly loginForm: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page, baseUrl: string) {
    super(page, baseUrl);
    
    // Initialize locators - using more robust selectors
    this.emailInput = this.page.locator("//input[@id='text-input-email']");
    this.passwordInput = this.page.locator("//input[@id='text-input-password']");
    this.loginButton = this.page.locator("//button[@class='ant-btn css-pdgk7u ant-btn-primary ant-btn-lg sc-cwKhYV fRUAnS sc-dkthxP hWKUQk']");
    
    // More flexible login form locator - look for the container that holds login elements
    this.loginForm = this.page.locator('//form, //div[contains(@class, "login") or contains(@class, "Login")], //div[contains(@class, "auth")], //div[contains(@class, "form")]').first();
    
    this.errorMessage = this.page.locator('//div[contains(@class, "error") or contains(@class, "Error")]');
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.navigateTo('login');
    await this.waitForPageLoad();
    
    // Wait for the email input to be visible (this indicates the form is loaded)
    try {
      await this.waitForElement(this.emailInput, 30000);
      console.log('Login form elements are visible');
    } catch (error) {
      console.log('Email input not found, but continuing...');
    }
    
    console.log('Navigated to login page');
  }

  /**
   * Fill email field
   */
  async fillEmail(email: string): Promise<void> {
    await this.waitForElement(this.emailInput);
    await this.fillWithRetry(this.emailInput, email);
    console.log(`Filled email: ${email}`);
  }

  /**
   * Fill password field
   */
  async fillPassword(password: string): Promise<void> {
    await this.waitForElement(this.passwordInput);
    await this.fillWithRetry(this.passwordInput, password);
    console.log('Password filled');
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    await this.waitForElement(this.loginButton);
    await this.clickWithRetry(this.loginButton);
    console.log('Login button clicked');
  }

  /**
   * Perform complete login
   */
  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLoginButton();
    console.log('Login completed');
  }

  /**
   * Check if login form is visible
   */
  async isLoginFormVisible(): Promise<boolean> {
    // Check if the email input is visible, which indicates the login form is loaded
    return await this.isElementVisible(this.emailInput);
  }

  /**
   * Check if email field is visible
   */
  async isEmailFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emailInput);
  }

  /**
   * Check if password field is visible
   */
  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.passwordInput);
  }

  /**
   * Check if login button is visible
   */
  async isLoginButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loginButton);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    if (await this.isElementVisible(this.errorMessage)) {
      return await this.getTextContent(this.errorMessage);
    }
    return '';
  }

  /**
   * Wait for login to complete (URL change)
   */
  async waitForLoginComplete(): Promise<void> {
    await this.waitForUrlToContain('app.rudderstack.com');
    console.log('Login completed, redirected to main app');
  }

  /**
   * Check if still on login page (indicating login failure)
   */
  async isStillOnLoginPage(): Promise<boolean> {
    const currentUrl = await this.getCurrentUrl();
    return currentUrl.includes('/login');
  }

  /**
   * Take screenshot of login page
   */
  async takeLoginPageScreenshot(): Promise<void> {
    await this.takeScreenshot('login_page');
  }
}
