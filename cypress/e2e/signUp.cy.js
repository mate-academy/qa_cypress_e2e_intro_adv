const { generateUser } = require('../support/generate');

Cypress.on('uncaught:exception', () => false);

describe('Sign Up page', () => {
  it('should provide an ability to register new account', () => {
    const user = generateUser();

    cy.visit('https://react-redux.realworld.io');
    cy.contains('Sign up').click();
    cy.get('h1').should('contain.text', 'Sign Up');

    cy.get('[placeholder="Username"]').type(user.username);
    cy.get('[placeholder="Email"]').type(user.email);
    cy.get('[placeholder="Password"]').type(user.password);
    cy.get('.btn').click();

    cy.get('nav').should('contain.text', user.username);
  });
});
