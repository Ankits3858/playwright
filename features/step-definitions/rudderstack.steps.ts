import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the RudderStack login page', async function (this: CustomWorld) {
  try {
    await this.loginPage!.navigateToLoginPage();
    console.log('Successfully navigated to login page');
  } catch (error) {
    console.error('Error navigating to login page:', error);
    throw error;
  }
});

When('I login with valid credentials', async function (this: CustomWorld) {
  const credentials = this.environmentManager!.getLoginCredentials();
  await this.loginPage!.login(credentials.email, credentials.password);
});

When('I navigate to the dashboard', async function (this: CustomWorld) {
  await this.dashboardPage!.navigateToDashboard();
});

When('I close any popup or modal elements', async function (this: CustomWorld) {
  await this.dashboardPage!.closePopupOrModal();
});

When('I navigate to the Connections section', async function (this: CustomWorld) {
  await this.dashboardPage!.navigateToConnections();
});

When('I wait for the page to load', async function (this: CustomWorld) {
  await this.connectionsPage!.waitForConnectionsPageLoad();
});

Then('I should see the data plane value', async function (this: CustomWorld) {
  this.dataPlaneValue = await this.connectionsPage!.getDataPlaneValue();
  expect(this.dataPlaneValue).toBeTruthy();
});

Then('I should see the key value', async function (this: CustomWorld) {
  this.keyValue = await this.connectionsPage!.getKeyValue();
  expect(this.keyValue).toBeTruthy();
});

When('I send an API request with the key and data plane values', async function (this: CustomWorld) {
  // Step 12: Prepare the API request - exactly as in original test
  const apiUrl = this.dataPlaneValue!; // API URL
  const key = this.keyValue!;  // Using the copied key value from the page

  // Prepare the request payload
  console.log('Preparing the API request payload...');
  const payload = {
    key: key,
  };
  
  this.apiResponse = await this.apiService!.sendAuthenticatedPost(apiUrl, payload, key);
});

Then('I should receive a successful API response', async function (this: CustomWorld) {
  const response = this.apiResponse!;
  
  // Step 15: Validate the response - exactly as in original test
  console.log('Validating the response...');
  expect(response.ok).toBeTruthy();
  expect(response.status).toBe(200);
  
  // Log response details
  this.apiService!.logResponseDetails(response);
});

When('I click on the testWebhook link', async function (this: CustomWorld) {
  await this.connectionsPage!.clickTestWebhookLink();
});

When('I click on the Events tab', async function (this: CustomWorld) {
  await this.connectionsPage!.clickEventsTab();
});

Then('I should see the delivered and failed statuses', async function (this: CustomWorld) {
  const statuses = await this.connectionsPage!.getStatuses();
  expect(statuses.delivered).toBeTruthy();
  expect(statuses.failed).toBeTruthy();
});


