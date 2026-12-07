import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';
import { resolve } from 'node:path';
import { CartWorld } from './world';

const authFile = resolve(process.cwd(), 'playwright', '.auth', 'user.json');
const baseURL = 'https://www.scriptedqa.com/';
let browser: Browser | undefined;

setDefaultTimeout(30_000);

BeforeAll(async () => {
  browser = await chromium.launch();
});

Before(async function (this: CartWorld) {
  if (!browser) {
    throw new Error('The Playwright browser was not initialized.');
  }

  const context = await browser.newContext({ baseURL, storageState: authFile });
  const page = await context.newPage();
  this.initialize(context, page);
});

After(async function (this: CartWorld) {
  try {
    await this.resetCart();
  } finally {
    await this.closeContext();
  }
});

AfterAll(async () => {
  await browser?.close();
  browser = undefined;
});
