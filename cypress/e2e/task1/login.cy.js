
describe("Task 1 - Login Functional Tests", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  // Test Case 1: Login with valid credentials
  it("TC-01: Should login successfully with valid credentials", () => {
    cy.get('[data-test="username"]').type("standard_user");

    cy.get('[data-test="password"]').type("secret_sauce");

    cy.get('[data-test="login-button"]').click();

    cy.url().should("include", "/inventory.html");

    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Products");
  });

  // Test Case 2: Login with incorrect password
  it("TC-02: Should display an error for incorrect password", () => {
    cy.get('[data-test="username"]').type("standard_user");

    cy.get('[data-test="password"]').type("wrong_password");

    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username and password do not match");
  });

  // Test Case 3: Login with both fields empty
  it("TC-03: Should display an error when login fields are empty", () => {
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username is required");
  });

});
