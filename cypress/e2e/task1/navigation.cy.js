
describe("Task 1 - Navigation Tests", () => {

  beforeEach(() => {
    cy.visit("/");

    // Login before testing navigation
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    cy.url().should("include", "/inventory.html");
  });

  // Test Case 4: Click shopping cart and verify navigation
  it("TC-04: Should navigate to the shopping cart", () => {

    cy.get('[data-test="shopping-cart-link"]').click();

    cy.url().should("include", "/cart.html");

    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Your Cart");
  });

  // Test Case 5: Navigate between two pages sequentially
  it("TC-05: Should navigate from Products to Cart and back to Products", () => {

    // First page: Products
    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Products");

    // Second page: Cart
    cy.get('[data-test="shopping-cart-link"]').click();

    cy.url().should("include", "/cart.html");

    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Your Cart");

    // Return to Products
    cy.get('[data-test="continue-shopping"]').click();

    cy.url().should("include", "/inventory.html");

    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Products");
  });

});
