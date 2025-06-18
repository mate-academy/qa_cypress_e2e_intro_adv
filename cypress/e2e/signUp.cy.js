/// <reference types="cypress" />

import generateUser from '../support/generate';

describe('Sign Up page', () => {
  beforeEach(() => {
    cy.visit('https://conduit.mate.academy/');
  });
  it('should provide an ability to register new account', () => {
    cy.contains('Sign up').should('exist').click();

    cy.url().should('include', '/register');

    cy.get('h1.text-xs-center').should('exist');

    const generated = generateUser();

    cy.get(':nth-child(1) > .form-control').type(generated.name);
    cy.get(':nth-child(2) > .form-control').type(generated.email);
    cy.get(':nth-child(3) > .form-control').type(generated.password);

    cy.get('.btn').should('exist').click();

    cy.get(':nth-child(4) > .nav-link').should(
      'have.text',
      generated.name.toLocaleLowerCase()
    );
  });
});
