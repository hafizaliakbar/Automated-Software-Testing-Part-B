
describe("Task 2 - Assertions and Aliases", () => {

  beforeEach(() => {
    cy.visit("/");

    cy.login("standard_user", "secret_sauce");

    cy.url().should("include", "/inventory.html");
  });

  // Assertion 1: Check element visibility
  it("TC-07: Should verify that the Products heading is visible", () => {

    cy.get('[data-test="title"]')
      .should("be.visible");

  });

  // Assertion 2: Check exact text
  it("TC-08: Should verify the Products heading text", () => {

    cy.get('[data-test="title"]')
      .should("have.text", "Products");

  });

  // Assertion 3: Check an HTML attribute
  it("TC-09: Should verify the shopping cart link attribute", () => {

    cy.get('[data-test="shopping-cart-link"]')
      .should("have.attr", "data-test", "shopping-cart-link");

  });

  // Negative assertion
  it("TC-10: Should verify that the login error is not displayed", () => {

    cy.get('[data-test="error"]')
      .should("not.exist");

  });

  // Alias test
  it("TC-11: Should use an alias to add a product to the cart", () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .as("addBackpackButton");

    cy.get("@addBackpackButton").click();

    cy.get('[data-test="shopping-cart-badge"]')
      .should("be.visible")
      .and("have.text", "1");

  });

});
