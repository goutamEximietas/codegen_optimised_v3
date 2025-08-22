/**
 * E2E Test Scenario for Order Submission and Fulfillment
 * Using Cypress
 */

describe('Order Submission and Fulfillment Flow', () => {
  it('should allow a user to submit an order and track fulfillment', () => {
    cy.visit('/login');
    cy.get('input[name=username]').type('testuser');
    cy.get('input[name=password]').type('password');
    cy.get('button[type=submit]').click();

    cy.url().should('include', '/dashboard');

    cy.get('button#new-order').click();
    cy.get('input[name=orderName]').type('Test Order');
    cy.get('button#submit-order').click();

    cy.contains('Order submitted successfully').should('be.visible');

    cy.visit('/orders');
    cy.contains('Test Order').should('be.visible');

    // Simulate fulfillment update
    cy.get('button#fulfill-order').click();
    cy.contains('Order fulfilled').should('be.visible');
  });
});
