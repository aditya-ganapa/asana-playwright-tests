const { test, expect } = require('@playwright/test');

// Load all test cases from the JSON file.
// '../' means "go up one folder" (from tests/ to the project root).
const testCases = require('../test-data/taskCases.json');

// Create one test for each test case in the file
for (const testCase of testCases) {
  test(`Test Case ${testCase.id}: "${testCase.task}" is in ${testCase.column} with tags ${testCase.tags.join(', ')}`, async ({ page }) => {
    // --- Log in ---
    await page.goto('https://create-asana-like-pr-39y5.bolt.host/');
    await page.getByLabel('Username').fill('admin');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

    // --- Open the project from the data ---
    await page.getByRole('button', { name: testCase.project }).click();
    await expect(page.getByRole('heading', { level: 1, name: testCase.project })).toBeVisible();

    // --- Find the column from the data ---
    const column = page
      .getByRole('heading', { level: 2, name: new RegExp(`^${testCase.column}`) })
      .locator('..');

    // --- Find the task card inside that column ---
    const card = column
      .getByRole('heading', { level: 3, name: testCase.task, exact: true })
      .locator('..');
    await expect(card).toBeVisible();

    // --- Check every tag listed in the data ---
    for (const tag of testCase.tags) {
      await expect(card.getByText(tag, { exact: true })).toBeVisible();
    }
  });
}