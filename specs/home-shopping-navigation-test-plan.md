# Home Page Shopping Navigation Test Case

## Application

- Home page: https://www.scriptedqa.com/home
- Destination: https://www.scriptedqa.com/shopping
- Browser: Google Chrome
- Priority: High

## Preconditions

- The user is authenticated and can access the home page.
- Start from a fresh home-page load.

## Test Case: Verify Shopping link navigates to the Shopping page

**Objective:** Verify the home page displays a `Shopping` navigation link and that selecting it opens the Shopping page.

**Steps:**

1. Navigate to `https://www.scriptedqa.com/home`.
2. Verify the home page is displayed.
3. Locate the `Shopping` link in the Categories navigation.
4. Verify the link is visible.
5. Click `Shopping`.

**Expected results:**

- The home page displays a visible `Shopping` link.
- Clicking the link navigates to `https://www.scriptedqa.com/shopping`.
- The destination page displays the `Products` heading.

## Exploration Result

The home page showed `Shopping` as a link with destination `/shopping`. Clicking it navigated to `https://www.scriptedqa.com/shopping`, where the `Products` heading was visible.
