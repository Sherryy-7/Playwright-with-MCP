# Shopping Page Test Plan

## Application

- URL: https://www.scriptedqa.com/shopping
- Browser: Google Chrome
- Priority: High

## Preconditions

- The user is authenticated.
- The cart is empty before each scenario.
- Each scenario starts from the Shopping page unless otherwise stated.

## Test Cases

### 1. Verify product catalogue

**Objective:** Confirm the Shopping page displays product information and purchase controls.

**Steps:**

1. Navigate to `https://www.scriptedqa.com/shopping`.
2. Observe the page heading and initial product list.
3. Inspect several product cards.

**Expected results:**

- The page displays the `Products` heading.
- Product cards show a product image, name, category, price, and `Add to Cart` button.
- The `Checkout Items` count starts at `0` with an empty cart.

### 2. Verify product search and filters

**Objective:** Confirm text search, category selection, price selection, and filter reset refine the product list.

**Steps:**

1. Enter `Mango` in the `Search products...` field.
2. Verify only the Mango product is displayed.
3. Clear the search text.
4. Select `Fruits` in the category filter.
5. Verify the list shows Mango, Apple, and Dragon Fruit, without products from other categories.
6. Select `Under $25` in the price filter.
7. Verify each displayed product is priced below $25.
8. Select `Reset Filters`.

**Expected results:**

- Search results match the entered product name.
- The category filter shows products in the selected category only.
- The price filter shows only products within the selected price range.
- Resetting filters restores the unfiltered product list and default filter selections.

### 3. Verify adding a product to the cart

**Objective:** Confirm adding a product updates its control and the cart item count.

**Steps:**

1. Ensure filters are reset and locate the Mango product card.
2. Click its `Add to Cart` button once.

**Expected results:**

- The `Checkout Items` count updates from `0` to `1`.
- The Mango card's button updates to show its cart quantity, `Add to Cart (1)`.

### 4. Verify cart contents and total

**Objective:** Confirm the cart navigation opens the bill with the selected product and correct amounts.

**Precondition:** Mango has been added once to the cart.

**Steps:**

1. Click the `Checkout Items` button.
2. Inspect the cart page.

**Expected results:**

- The browser navigates to `https://www.scriptedqa.com/cart`.
- The page displays the `Bill` heading.
- The cart contains Mango with quantity `x1`.
- The item price and line total are `$1.00`, and the grand total is `$1.00`.
- The `Place Order` button is visible; do not submit an order as part of this test.

## Exploration Result

The page displayed product cards with images, names, categories, prices, and add-to-cart buttons. Searching for `Mango` returned that product. Selecting `Fruits` displayed Mango, Apple, and Dragon Fruit; applying `Under $25` kept the listed fruit products. Adding Mango changed the cart count to `1` and its button to `Add to Cart (1)`. Opening the cart displayed Mango at quantity `x1` and a `$1.00` grand total. The temporary test item was cleared after exploration.
