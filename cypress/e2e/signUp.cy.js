import { generateUser } from '../support/generate.js';

describe('Sign Up page', () => {
  it('should provide an ability to register a new account', () => {
    const user = generateUser();
    cy.visit('https://react-redux.realworld.io/#/register');
    cy.get('input[placeholder="Username"]').type(user.username);
    cy.get('input[placeholder="Email"]').type(user.email);
    cy.get('input[placeholder="Password"]').type(user.password);
    cy.get('button[type="submit"]').contains('Sign up').click();
    cy.get('nav').should('contain', user.username);
  });
});
