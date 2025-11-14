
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

  context('b) Hatalı durumlar', () => {
    it('email yanlış girildiğinde: 1 hata, doğru mesaj, buton disabled', () => {
      cy.get('[data-cy="email"]').clear().type('yanlis-email');
      cy.get('[data-cy="password"]').clear().type('StrongPassword123!');
      cy.get('[data-cy="accept-rules"]').check();

      cy.get('[data-cy="error"]').should('have.length', 1);
      cy.contains('Lütfen geçerli bir e-posta adresi girin').should('exist');
      cy.get('[data-cy="submit"]').should('be.disabled');
    });

    it('email ve password yanlış: 2 hata, password hata mesajı var, buton disabled', () => {
      cy.get('[data-cy="email"]').clear().type('yanlis-email');
      cy.get('[data-cy="password"]').clear().type('123');
      cy.get('[data-cy="accept-rules"]').check();

      cy.get('[data-cy="error"]').should('have.length', 2);
      cy.contains('Parola en az 8 karakter olmalı').should('exist');
      cy.get('[data-cy="submit"]').should('be.disabled');
    });

    it('email ve password doğru ama kuralları kabul etmedim: buton disabled', () => {
      cy.get('[data-cy="email"]').clear().type('user@example.com');
      cy.get('[data-cy="password"]').clear().type('StrongPassword123!');
      cy.get('[data-cy="accept-rules"]').uncheck();

      cy.get('[data-cy="submit"]').should('be.disabled');
    });
  });
});