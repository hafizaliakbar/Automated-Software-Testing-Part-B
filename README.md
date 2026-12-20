
# Automated Software Testing - Part B
## Cypress UI Automation Testing

### Project Overview
This project demonstrates automated UI testing using Cypress.
The selected website is SauceDemo:
https://www.saucedemo.com

The project covers functional testing, navigation testing,
form submission, assertions, aliases, and custom commands.

### Technologies Used
- Cypress
- JavaScript
- Node.js
- npm
- Google Chrome
- SauceDemo website

### Installation and Setup

1. Install Node.js and npm.
2. Open the project folder in PowerShell.
3. Install project dependencies:

   npm install

4. Open Cypress:

   npm run cy:open

5. Select E2E Testing.
6. Select Chrome.
7. Open the required test file.

### Running Tests

To open the Cypress Test Runner:

   npm run cy:open

To execute all tests from the command line:

   npm run cy:run

### Project Structure

Part-B-Cypress/
|
|-- cypress/
|   |-- e2e/
|   |   |-- task1/
|   |   |   |-- login.cy.js
|   |   |   |-- navigation.cy.js
|   |   |   |-- form.cy.js
|   |   |
|   |   |-- task2/
|   |       |-- assertions-aliases.cy.js
|   |       |-- custom-command.cy.js
|   |
|   |-- support/
|       |-- commands.js
|       |-- e2e.js
|
|-- Evidence/
|-- cypress.config.js
|-- package.json
|-- package-lock.json
|-- README.md

### Task 1 - UI Functional Testing

The following test cases were implemented:

1. Successful login using valid credentials.
2. Login using an incorrect password.
3. Login with empty username and password fields.
4. Navigation to the shopping cart.
5. Navigation between Products and Cart pages.
6. Checkout form submission and order confirmation.

### Task 2 - Assertions, Aliases and Custom Commands

The following features were implemented:

1. Visibility assertion using should('be.visible').
2. Exact text assertion using should('have.text').
3. HTML attribute assertion using should('have.attr').
4. Negative assertion using should('not.exist').
5. Element aliasing using as() and get('@alias').
6. Reusable login custom command using Cypress.Commands.add().
7. beforeEach() hook to execute setup steps before tests.

### Custom Command

A reusable login command was created:

cy.login(username, password)

It is defined in:

cypress/support/commands.js

### Test Results

All 12 implemented test cases passed successfully
in the Cypress Test Runner.

### Evidence

The Evidence folder contains screenshots of the
successful Cypress test executions.

### Reflection

During this project, I learned how to automate web
application testing using Cypress. One challenge was
configuring Cypress and downloading its desktop
application, which I resolved by retrying the installation.
I also learned how to identify web elements using
data-test selectors and verify application behavior
using assertions. Implementing aliases and reusable
custom commands helped me understand how to write
cleaner and more maintainable test scripts. Overall,
this project improved my understanding of automated
functional and UI testing.
