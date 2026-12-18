const { test, expect } = require('@playwright/test');

test('Test Case 1: Implement user authentication is in To Do with correct tags', async ({ page }) => {
  // --- Log in (same as Step 2) ---
  await page.goto('https://create-asana-like-pr-39y5.bolt.host/');
  await page.getByLabel('Username').fill('admin');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

  // --- Open the project ---
  await page.getByRole('button', { name: 'Web Application' }).click();
  // Prove we're on the right project: the page header (an <h1>) shows its name
  await expect(page.getByRole('heading', { level: 1, name: 'Web Application' })).toBeVisible();

  // --- Find the "To Do" column ---
  // The column title is an <h2> like "To Do (2)". /^To Do/ means "text that STARTS WITH To Do"
  const column = page.getByRole('heading', { level: 2, name: /^To Do/ }).locator('..');

  // --- Find the task card INSIDE that column only ---
  const card = column
    .getByRole('heading', { level: 3, name: 'Implement user authentication', exact: true })
    .locator('..');
  await expect(card).toBeVisible();

  // --- Check the tags INSIDE that card only ---
  await expect(card.getByText('Feature', { exact: true })).toBeVisible();
  await expect(card.getByText('High Priority', { exact: true })).toBeVisible();
});