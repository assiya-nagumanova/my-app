
describe('Login form - E2E', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5174/'); 
  });

  it('a) Başarılı form doldurulduğunda submit edebiliyorum ve success sayfası açılıyor', () => {
    cy.get('[data-cy="email"]').clear().type('user@example.com');
    cy.get('[data-cy="password"]').clear().type('StrongPassword123!');
    cy.get('[data-cy="accept-rules"]').check();

    cy.get('[data-cy="submit"]').should('not.be.disabled').click();

    cy.url().should('include', '/success');
    cy.contains('İşlem başarıyla tamamlandı.').should('exist'); 
  });

 
});