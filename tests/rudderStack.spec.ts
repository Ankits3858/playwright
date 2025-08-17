import { test, expect, Page, Browser, Request } from '@playwright/test';

test.only("RudderStack and API Test", async ({ browser, page, request }: { browser: Browser, page: Page, request: Request }) => {
  // Step 1: Create a new browser context with a standard screen size (1366x768)
  console.log('Creating a new browser context with viewport 1366x768...');
  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 }, // Standard screen size (1366x768)
  });

  // Create a new page in the maximized context
  console.log('Creating a new page in the browser context...');
  page = await context.newPage();

  // Step 2: Navigate to the login page
  console.log('Navigating to the login page...');
  await page.goto("https://app.rudderstack.com/login");
  
  // Step 3: Fill in the login credentials
  console.log('Filling in the login credentials...');
  await page.locator("//input[@id='text-input-email']").fill("vakonef776@futebr.com");
  await page.locator("//input[@id='text-input-password']").fill("Tester07!!!!");

  // Step 4: Click on the login button
  console.log('Clicking the login button...');
  await page.locator("//button[@class='ant-btn css-pdgk7u ant-btn-primary ant-btn-lg sc-cwKhYV fRUAnS sc-dkthxP hWKUQk']").click();

  // Step 5: Handle pop-up (do this later)
  console.log('Handling pop-up (do this later)...');
  await page.locator("//*[contains(text(),'do this later')]").click();
  
  // Step 6: Navigate to the dashboard
  console.log('Navigating to the dashboard...');
  await page.locator("//span[normalize-space()='Go to dashboard']").click();

  // Step 7: Close any introductory or modal elements
  console.log('Closing any introductory or modal elements...');
  await page.locator("//button[@data-action='close']").click();

  // Step 8: Navigate to the Connections section
  console.log('Navigating to the Connections section...');
  await page.locator("//span[normalize-space()='Connections']").click();

  // Step 9: Wait for page elements to load
  console.log('Waiting for page elements to load...');
  await page.waitForTimeout(7000);

  // Step 10: Get the Data plane value
  console.log('Retrieving Data plane value...');
  const data_plane_value = await page.locator('//div[@class="sc-hHvloA dASOzL"]').textContent();
  console.log('Data plane value:', data_plane_value);

  // Step 11: Retrieve the key value from the second span element and log it
  console.log('Retrieving key value from the page...');
  const keyValue = await page.locator('(//span[@class="sc-kDnyiN kWZpvc text-ellipsis"])[2]').textContent();
  console.log('Key value:', keyValue);

  // Step 12: Prepare the API request
  const apiUrl = data_plane_value!; // API URL
  const key = keyValue!;  // Using the copied key value from the page

  // Prepare the request payload
  console.log('Preparing the API request payload...');
  const payload = {
    key: key,
  };

  // Step 13: Send the POST request
  console.log(`Sending the POST request to ${apiUrl}...`);
  const response = await request.post(apiUrl, {
    data: payload,
    headers: {
      'Authorization': `Basic ${key}`, // Using the key value for Basic Authorization
      'Content-Type': 'application/json'
    }
  });

  // Step 14: Handle the API response
  console.log('Checking response content type...');
  const contentType = response.headers()['content-type'];
  
  if (contentType && contentType.includes('application/json')) {
    try {
      console.log('Parsing JSON response...');
      const responseBody = await response.text();
      const jsonResponse = JSON.parse(responseBody);  // Parse the response body as JSON
      
      // Log the response body
      console.log('API Response:', jsonResponse);

      // Step 15: Validate the response
      console.log('Validating the response...');
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
      expect(jsonResponse).toHaveProperty('status', 'success');
    } catch (error) {
      console.error('Error parsing JSON:', error);
    }
  } else {
    // Handle non-JSON responses (e.g., plain text)
    const responseBodyText = await response.text();
    console.log('Non-JSON Response:', responseBodyText);
  }

  // Step 16: Interact with the page to get status values
  console.log('Clicking on the testWebhook link...');
  await page.locator("//span[contains(text(),'testWebhook')]").click();

  console.log('Clicking on the Events tab...');
  await page.locator("//div[contains(text(),'Events')]").click();

  // Step 17: Retrieve and log the delivered and failed statuses
  console.log('Retrieving delivered and failed statuses...');
  const deliveredStatus = await page.locator('(//h2[@class="sc-gKHVrV kFyvFM"])[1]').textContent();
  const failedStatus = await page.locator('(//h2[@class="sc-gKHVrV kFyvFM"])[2]').textContent();

  console.log('Delivered Status:', deliveredStatus);
  console.log('Failed Status:', failedStatus);
});
