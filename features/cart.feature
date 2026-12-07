Feature: Cart page
  Background:
    Given the cart is empty

  @sanity @regression
  Scenario: Verify cart item summary
    When I add 1 Mango to the cart
    And I open the cart
    Then the cart displays the Bill heading and Item, Price, Qty, and Total columns
    And the Mango row shows unit price "$1.00", quantity "x1", and line total "$1.00"
    And the grand total is "$1.00"

  @sanity @regression
  Scenario: Verify quantity and total calculation
    When I add 2 Mangoes to the cart
    And I open the cart
    Then the Mango row shows unit price "$1.00", quantity "x2", and line total "$2.00"
    And the grand total is "$2.00"

  @regression
  Scenario: Verify clearing the cart
    When I add 1 Mango to the cart
    And I open the cart
    And I clear the cart
    Then the cart shows the empty-cart message and no Clear Cart control

  @regression
  Scenario: Verify returning to Shopping preserves cart contents
    When I add 1 Mango to the cart
    And I open the cart
    And I return to Shopping
    Then the Shopping page shows one checkout item
    And Mango's Add to Cart control shows quantity 1
