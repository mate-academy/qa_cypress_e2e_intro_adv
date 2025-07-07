import generateUser from '../support/generate';

describe('Sign Up page', () => {
  it('should provide an ability to register new account', () => {
    const { email, password, username } = generateUser();

    cy.visit('user/register');

    cy.get('[placeholder="Username"]').type(username);
    cy.get('[placeholder="Email"]').type(email);
    cy.get('[placeholder="Password"]').type(password);
    cy.get('.btn-primary').click();

    cy.get('nav').should('contain', username.toLowerCase());
  });
});
