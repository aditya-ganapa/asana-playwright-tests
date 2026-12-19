const { test } = require('@playwright/test');
const { login } = require('../helpers/boardHelpers');

test('user can log in with valid credentials', async ({ page }) => {
  await login(page); // includes the check that the Logout button appears
});