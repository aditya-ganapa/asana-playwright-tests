const { test, expect } = require('@playwright/test');
const testCases = require('../test-data/taskCases.json');
const { login, openProject, getTaskCard } = require('../helpers/boardHelpers');

test.describe('Project board tasks', () => {
  // Runs before EVERY test in this group
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  for (const testCase of testCases) {
    test(`Test Case ${testCase.id}: "${testCase.task}" is in ${testCase.column} with tags ${testCase.tags.join(', ')}`, async ({ page }) => {
      await openProject(page, testCase.project);

      // The task must be inside the expected column
      const card = getTaskCard(page, testCase.column, testCase.task);
      await expect(card).toBeVisible();

      // Each expected tag must be on the card
      for (const tag of testCase.tags) {
        await expect(card.getByText(tag, { exact: true })).toBeVisible();
      }

      // ...and the card must have EXACTLY these tags (no extras), in this order
      await expect(card.locator('p + div > span')).toHaveText(testCase.tags);
    });
  }
});