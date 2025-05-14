import { generateUser } from '../support/generateUser';

describe('Sign Up page', () => {
  const { username, email, password } = generateUser();

  it('should provide an ability to register new account', () => {
    cy.visit('user/register');

    cy.getByPlaceholder('Username').type(username);
    cy.getByPlaceholder('Email').type(email);
    cy.getByPlaceholder('Password').type(password);
    cy.contains('[type="submit"]', 'Sign up').click();

    cy.get('nav').should('contain', username.toLowerCase());
  });
});
