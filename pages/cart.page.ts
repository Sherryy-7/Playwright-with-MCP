import { expect, Page } from '@playwright/test';

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export class CartPage {
  constructor(private readonly page: Page) {}

  async assertCartPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/cart\/?$/);
    await expect(this.page.getByRole('heading', { name: /Bill/ })).toBeVisible();
  }

  async assertSummaryColumns(): Promise<void> {
    for (const column of ['ITEM', 'PRICE', 'QTY', 'TOTAL']) {
      await expect(this.page.getByText(new RegExp(`^${column}$`, 'i'))).toBeVisible();
    }
  }

  async assertItemSummary(
    productName: string,
    unitPrice: string,
    quantity: string,
    lineTotal: string,
  ): Promise<void> {
    const itemRow = this.page.getByText(productName, { exact: true }).locator('xpath=../..');

    await expect(itemRow).toBeVisible();
    const expectedRow = new RegExp(
      `${escapeRegExp(unitPrice)}[\\s\\S]*${escapeRegExp(quantity)}[\\s\\S]*${escapeRegExp(lineTotal)}`,
    );
    await expect(itemRow).toContainText(expectedRow);
  }

  async assertGrandTotal(amount: string): Promise<void> {
    const total = this.page.getByText('Grand Total', { exact: true }).locator('xpath=..');
    await expect(total).toContainText(amount);
  }

  async clearCart(): Promise<void> {
    await this.page.getByRole('button', { name: 'Clear Cart', exact: true }).click();
  }

  async assertEmpty(): Promise<void> {
    await expect(this.page.getByText('Your cart is empty.', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Mango', { exact: true })).toBeHidden();
    await expect(this.page.getByRole('button', { name: 'Clear Cart', exact: true })).toBeHidden();
  }

  async returnToShopping(): Promise<void> {
    await this.page.getByRole('button', { name: 'Back to Shopping', exact: true }).click();
    await expect(this.page).toHaveURL(/\/shopping\/?$/);
  }
}
