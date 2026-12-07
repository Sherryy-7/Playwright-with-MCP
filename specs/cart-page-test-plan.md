# Cart Page Test Plan

## Application

- Cart URL: https://www.scriptedqa.com/cart
- Shopping URL: https://www.scriptedqa.com/shopping
- Browser: Google Chrome
- Priority: High

## Preconditions

- The user is authenticated.
- For populated-cart scenarios, add the specified product(s) from the Shopping page before opening the cart.
- Run each scenario with a clean cart unless the scenario explicitly requires existing items.

## Test Cases

### 1. Verify cart item summary

**Objective:** Confirm that the cart displays the selected item and its pricing details.

**Precondition:** Add one Mango to the cart.

**Steps:**

1. Navigate to `https://www.scriptedqa.com/cart`.
2. Inspect the cart heading, column labels, and item row.

**Expected results:**

- The page displays the `Bill` heading.
- The cart shows the `Item`, `Price`, `Qty`, and `Total` columns.
- Mango is listed with unit price `$1.00`, quantity `x1`, and line total `$1.00`.
- The grand total is `$1.00`.

### 2. Verify quantity and total calculation

**Objective:** Confirm cart quantity and totals update when the same product is added more than once.

**Precondition:** Add Mango to the cart twice from the Shopping page.

**Steps:**

1. Open `https://www.scriptedqa.com/cart`.
2. Inspect the Mango row and grand total.

**Expected results:**

- Mango is shown with quantity `x2`.
- The unit price remains `$1.00`.
- The line total and grand total are both `$2.00`.

### 3. Verify clearing the cart

**Objective:** Confirm the `Clear Cart` control removes all cart items.

**Precondition:** The cart contains at least one item.

**Steps:**

1. Open `https://www.scriptedqa.com/cart`.
2. Click `Clear Cart`.

**Expected results:**

- The item rows are removed.
- The page displays `Your cart is empty.`
- The `Clear Cart` control is no longer displayed.

### 4. Verify returning to Shopping preserves cart contents

**Objective:** Confirm that returning to Shopping does not discard cart items.

**Precondition:** Add one Mango to the cart and open the cart page.

**Steps:**

1. Click `Back to Shopping`.
2. Inspect the Shopping page's `Checkout Items` count and Mango product card.

**Expected results:**

- The browser navigates to `https://www.scriptedqa.com/shopping`.
- The cart count still reflects the item in the cart.
- Mango's `Add to Cart` control reflects its existing quantity.

## Exploration Result

The cart displayed item, price, quantity, and total details. With two Mangoes, the quantity showed `x2` and both the line and grand totals showed `$2.00`. `Clear Cart` displayed `Your cart is empty.` after removing the item. `Back to Shopping` returned to `/shopping` and preserved the item and cart count. The `Place Order` button was visible during exploration but was not submitted.
