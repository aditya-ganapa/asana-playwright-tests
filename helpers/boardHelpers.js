const { expect } = require('@playwright/test');

// Demo credentials from the assignment, kept in one place
const CREDENTIALS = { username: 'admin', password: 'password123' };

/** Logs into the demo app and confirms the login worked. */
async function login(page) {
  await page.goto('/'); // '/' = the baseURL from playwright.config.js
  await page.getByLabel('Username').fill(CREDENTIALS.username);
  await page.getByLabel('Password').fill(CREDENTIALS.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
}

/** Clicks a project in the sidebar and confirms it opened. */
async function openProject(page, projectName) {
  await page.getByRole('button', { name: projectName }).click();
  await expect(page.getByRole('heading', { level: 1, name: projectName })).toBeVisible();
}

/** Returns the task card found INSIDE the given column only. */
function getTaskCard(page, columnName, taskName) {
  const column = page
    .getByRole('heading', { level: 2, name: new RegExp(`^${columnName}`) })
    .locator('..');
  return column
    .getByRole('heading', { level: 3, name: taskName, exact: true })
    .locator('..');
}

// Make these functions available to other files
module.exports = { login, openProject, getTaskCard };