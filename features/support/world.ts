import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { BrowserContext, Page } from '@playwright/test';
import { CartPage } from '../../pages/cart.page';
import { ShoppingPage } from '../../pages/shopping.page';

export class CartWorld extends World {
  private context?: BrowserContext;
  private cart?: CartPage;
  private shopping?: ShoppingPage;

  constructor(options: IWorldOptions) {
    super(options);
  }

  initialize(context: BrowserContext, page: Page): void {
    this.context = context;
    this.cart = new CartPage(page);
    this.shopping = new ShoppingPage(page);
  }

  get cartPage(): CartPage {
    if (!this.cart) {
      throw new Error('The cart page has not been initialized for this scenario.');
    }
    return this.cart;
  }

  get shoppingPage(): ShoppingPage {
    if (!this.shopping) {
      throw new Error('The shopping page has not been initialized for this scenario.');
    }
    return this.shopping;
  }

  async resetCart(): Promise<void> {
    await this.shoppingPage.open();

    if (await this.shoppingPage.checkoutItemCount() > 0) {
      await this.shoppingPage.openCart();
      await this.cartPage.clearCart();
      await this.shoppingPage.open();
    }

    await this.shoppingPage.assertCheckoutItemCount(0);
  }

  async closeContext(): Promise<void> {
    await this.context?.close();
    this.context = undefined;
  }
}

setWorldConstructor(CartWorld);
