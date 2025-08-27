/// <reference types="Cypress"/>

import { generateUser } from '../support/generate';

describe('Rejestracja nowego użytkownika', () => {
  it('powinna umożliwiać stworzenie konta', () => {
    const user = generateUser();

    cy.visit('https://react-redux.realworld.io/#/register');

    cy.get('input[placeholder="Username"]').type(user.username);
    cy.get('input[placeholder="Email"]').type(user.email);
    cy.get('input[placeholder="Password"]').type(user.password, { log: false });

    cy.get('[type="submit"]').click();

    cy.get('.navbar')
      .contains('a', user.username)
      .should('be.visible');
  });
});
