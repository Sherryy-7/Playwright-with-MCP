import { Given, Then, When } from '@cucumber/cucumber';
import { CartWorld } from '../support/world';

Given('the cart is empty', async function (this: CartWorld) {
  await this.resetCart();
});

When(/^I add (\d+) Mango(?:es)? to the cart$/, async function (
  this: CartWorld,
  quantity: string,
) {
  await this.shoppingPage.addProduct('Mango', Number(quantity));
});

When('I open the cart', async function (this: CartWorld) {
  await this.shoppingPage.openCart();
  await this.cartPage.assertCartPage();
});

When('I clear the cart', async function (this: CartWorld) {
  await this.cartPage.clearCart();
});

When('I return to Shopping', async function (this: CartWorld) {
  await this.cartPage.returnToShopping();
});

Then('the cart displays the Bill heading and Item, Price, Qty, and Total columns', async function (
  this: CartWorld,
) {
  await this.cartPage.assertCartPage();
  await this.cartPage.assertSummaryColumns();
});

Then(
  'the Mango row shows unit price {string}, quantity {string}, and line total {string}',
  async function (this: CartWorld, unitPrice: string, quantity: string, lineTotal: string) {
    await this.cartPage.assertItemSummary('Mango', unitPrice, quantity, lineTotal);
  },
);

Then('the grand total is {string}', async function (this: CartWorld, amount: string) {
  await this.cartPage.assertGrandTotal(amount);
});

Then('the cart shows the empty-cart message and no Clear Cart control', async function (this: CartWorld) {
  await this.cartPage.assertEmpty();
});

Then('the Shopping page shows one checkout item', async function (this: CartWorld) {
  await this.shoppingPage.assertShoppingPage();
  await this.shoppingPage.assertCheckoutItemCount(1);
});

Then("Mango's Add to Cart control shows quantity 1", async function (this: CartWorld) {
  await this.shoppingPage.assertProductQuantity('Mango', 1);
});
