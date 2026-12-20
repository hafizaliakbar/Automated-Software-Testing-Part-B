
describe("Task 1 - Checkout Form Test", () => {

  beforeEach(() => {
    cy.visit("/");

    // Login
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    // Add a product to the cart
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Open cart
    cy.get('[data-test="shopping-cart-link"]').click();

    // Start checkout
    cy.get('[data-test="checkout"]').click();
  });

  // Test Case 6: Fill and submit checkout form
  it("TC-06: Should fill and submit the checkout form successfully", () => {

    cy.get('[data-test="firstName"]').type("Hafiz");

    cy.get('[data-test="lastName"]').type("Ali");

    cy.get('[data-test="postalCode"]').type("54000");

    cy.get('[data-test="continue"]').click();

    // Verify checkout overview
    cy.url().should("include", "/checkout-step-two.html");

    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Checkout: Overview");

    // Finish checkout
    cy.get('[data-test="finish"]').click();

    // Verify successful order
    cy.get('[data-test="complete-header"]')
      .should("be.visible")
      .and("have.text", "Thank you for your order!");
  });

});
