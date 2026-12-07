import { test, expect } from '@playwright/test';

test.describe('Authentication State Verification', () => {
  test('Verify authenticated session in a fresh browser context', async ({ page }) => {
    // 1. Navigate to /home using the saved authenticated storage state.
    await page.goto('/home');

    // 2. Verify the home page is displayed.
    await expect(page).toHaveURL(/\/home\/?$/);

    // 3. Verify Sign Out is visible.
    await expect(page.getByText('Sign Out', { exact: true })).toBeVisible();

    // 4. Verify authToken exists in localStorage without reading or logging its value.
    const hasAuthToken = await page.evaluate(() => window.localStorage.getItem('authToken') !== null);
    expect(hasAuthToken).toBe(true);
  });
});
