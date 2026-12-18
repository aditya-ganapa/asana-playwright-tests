// Bring in Playwright's test runner and its assertion library
const { test, expect } = require('@playwright/test');

test('user can log in with valid credentials', async ({ page }) => {
  // 1. Open the demo app
  await page.goto('https://create-asana-like-pr-39y5.bolt.host/');

  // 2. Fill in the form (the field is labeled "Username", not "Email")
  await page.getByLabel('Username').fill('admin');
  await page.getByLabel('Password').fill('password123');

  // 3. Submit the form
  await page.getByRole('button', { name: 'Sign in' }).click();

  // 4. Prove we're logged in: the Logout button only exists after login
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
});