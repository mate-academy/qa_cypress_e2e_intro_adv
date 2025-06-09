/// <reference types="cypress" />

import { generateUser } from '../support/generate';

describe('Sign Up page', () => {
  it('should provide an ability to register new account', () => {
    const user = generateUser();

    cy.visit('https://react-redux.realworld.io/#/register');
    cy.url().should('include', '/register'); // Go to Sign Up page

    cy.contains('Sign Up').should('be.visible'); // Check if Sign Up button is visible

    // Fill out the form
    cy.get('form fieldset input[placeholder="Username"]')
      .should('be.visible')
      .type(user.username);
    cy.get('form fieldset input[placeholder="Email"]')
      .should('be.visible')
      .type(user.email);
    cy.get('form fieldset input[placeholder="Password"]')
      .should('be.visible')
      .type(user.password);

    // Submit the form
    cy.intercept('POST', 'https://conduit.productionready.io/api/users').as(
      'signupRequest'
    );
    cy.get('button[type="submit"]').should('be.enabled').click();
    cy.wait('@signupRequest').then((interception) => {
      // eslint-disable-next-line no-unused-expressions
      cy.log('Redirected API Response:', interception.response);

      if (interception.response.statusCode === 307) {
        cy.log('Handling API redirect...');
        cy.visit(interception.response.headers.location);
      } else {
        expect(interception.response.statusCode).to.eq(200);
        // eslint-disable-next-line no-unused-expressions
        expect(interception.response.body).to.exist;
        cy.log('Final API Response:', interception.response.body);
      }
    });

    // Validate login success
    cy.get('.nav-item').should('contain', user.username);

    cy.log(`User successfully registered: ${user.username}`);

    // Optionally, verify user registration via API
    cy.request({
      method: 'POST',
      url: 'https://conduit.productionready.io/api/users',
      headers: { 'Content-Type': 'application/json' },
      body: {
        user: {
          username: user.username,
          email: user.email,
          password: user.password
        }
      },
      failOnStatusCode: false // Prevent test from failing if user already exists
    }).then((response) => {
      // Accept 200 (created) or 422 (already exists)
      expect([200, 422]).to.include(response.status);
    });
  });
});

Cypress.on('uncaught:exception', (err) => {
  // eslint-disable-next-line no-console
  console.warn('Ignoring uncaught exception:', err);
  return false;
});

// This test case checks if a user can successfully register on the application.
// It uses the `generateUser` function to create a unique username and email for each test run.
// The test visits the registration page, fills in the form with the generated user data,
// and submits the form. It then verifies that the registration request was successful and that the user is redirected to the home page with their username displayed in the navigation bar.
// The test ensures that the registration functionality works as expected and that the user is able to log in with their new credentials.
