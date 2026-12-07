import { expect, Page } from '@playwright/test';

export class ShoppingPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/shopping');
    await this.assertShoppingPage();
  }

  async assertShoppingPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/shopping\/?$/);
  }

  async addProduct(productName: string, quantity: number): Promise<void> {
    const productCard = this.page.getByText(productName, { exact: true }).locator('xpath=..');
    const addToCartButton = productCard.getByRole('button', {
      name: /^Add to Cart(?: \(\d+\))?$/,
    });

    for (let count = 1; count <= quantity; count += 1) {
      await addToCartButton.click();
      await expect(addToCartButton).toHaveText(`Add to Cart (${count})`);
    }
  }

  async checkoutItemCount(): Promise<number> {
    const checkoutButton = this.page.getByRole('button', { name: /Checkout Items:/ });
    const text = await checkoutButton.innerText();
    const match = text.match(/Checkout Items:\s*(\d+)/);

    if (!match) {
      throw new Error('Could not read the Checkout Items count.');
    }

    return Number(match[1]);
  }

  async openCart(): Promise<void> {
    await this.page.getByRole('button', { name: /Checkout Items:/ }).click();
    await expect(this.page).toHaveURL(/\/cart\/?$/);
  }

  async assertCheckoutItemCount(count: number): Promise<void> {
    await expect(this.page.getByRole('button', { name: /Checkout Items:/ }))
      .toHaveText(new RegExp(`Checkout Items:\\s*${count}`));
  }

  async assertProductQuantity(productName: string, quantity: number): Promise<void> {
    const productCard = this.page.getByText(productName, { exact: true }).locator('xpath=..');
    await expect(productCard.getByRole('button', {
      name: `Add to Cart (${quantity})`,
      exact: true,
    })).toBeVisible();
  }
}
