// cypress/e2e/mercado_livre_busca.cy.js

describe('Funcionalidade de Busca no Mercado Livre', () => {
  const searchTerm = "Monitor Gamer";

  beforeEach(() => {
    // Ignora exceções não tratadas do site para evitar falhas no teste.
    cy.on('uncaught:exception', (err, runnable) => false);

    cy.visit('https://www.mercadolivre.com.br/');
    cy.url().should('include', 'mercadolivre.com.br');
    cy.title().should('include', 'Mercado Livre');
  });

  it(`deve realizar uma busca por "${searchTerm}" e verificar os resultados`, () => {
    // Realiza a busca pelo termo no campo de pesquisa.
    cy.get('input.nav-search-input')
      .should('be.visible')
      .type(searchTerm)
      .type('{enter}');

    // Valida a URL da página de resultados no contexto principal.
    cy.url().should('include', 'lista.mercadolivre.com.br');
    cy.url().should('include', 'monitor-gamer');

    // Interage com o subdomínio 'lista.mercadolivre.com.br' usando cy.origin.
    cy.origin('https://lista.mercadolivre.com.br', () => {
      // Garante que a URL da página de resultados está carregada e estável.
      cy.url().should('include', 'https://lista.mercadolivre.com.br/monitor-gamer');

      // Verifica a presença e visibilidade do primeiro item de produto na lista de resultados.
      cy.get('.ui-search-layout__item', { timeout: 10000 })
        .first()
        .should('be.visible');
    });
  });
});