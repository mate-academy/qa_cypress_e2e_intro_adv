import generateUser from '../support/generateUser';

describe('Sign Up page', () => {
  it('should provide an ability to register new account', () => {
    const { username, email, password } = generateUser();

    cy.visit('user/register');
    cy.getByPlaceholder('Username').type(username);
    cy.getByPlaceholder('Username').should('have.value', username);
    cy.getByPlaceholder('Email').type(email);
    cy.getByPlaceholder('Email').should('have.value', email);
    cy.getByPlaceholder('Password').type(password);
    cy.getByPlaceholder('Password').should('have.value', password);
    cy.contains('[type="submit"]', 'Sign up').click();
    cy.get(`[href="/profile/${username.toLowerCase()}"]`).should('be.visible');
  });
});
