import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { test, expect } from '@playwright/test';

const authFile = join(__dirname, '..', 'playwright', '.auth', 'user.json');

test('authenticate', async ({ page }) => {
  const username = process.env.SCRIPTEDQA_USERNAME;
  const password = process.env.SCRIPTEDQA_PASSWORD;

  if (!username || !password) {
    throw new Error('SCRIPTEDQA_USERNAME and SCRIPTEDQA_PASSWORD must be set.');
  }

  await page.goto('/');
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/home\/?$/);

  await mkdir(dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});
