
describe("Task 2 - Custom Commands", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  // Test custom login command
  it("TC-12: Should login using the custom login command", () => {

    cy.login("standard_user", "secret_sauce");

    cy.url().should("include", "/inventory.html");

    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Products");

  });

});
