const { test } = require('@playwright/test');

test("Google page test", async ({ browser, page }) => {
  await page.goto("https://www.google.com");
});