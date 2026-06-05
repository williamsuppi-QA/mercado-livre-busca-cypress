# Teste de Busca no Mercado Livre com Cypress

Este projeto implementa um teste automatizado de interface (E2E) usando Cypress para validar a funcionalidade de busca de produtos no site do Mercado Livre.

O objetivo é demonstrar conhecimentos práticos em automação de testes de UI, incluindo o uso de `cy.origin` para lidar com navegação entre domínios diferentes (cross-origin).

---

## Tecnologias utilizadas

- Node.js
- Cypress
- JavaScript

---

## Pré-requisitos

Antes de rodar o projeto, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- [Git](https://git-scm.com/)

No Windows, você pode usar **Git Bash**, **PowerShell** ou **Prompt de Comando**.  
No macOS e Linux, use o terminal padrão do sistema.

---

## Como baixar e executar o projeto

1. **Clonar o repositório**

```bash
git clone https://github.com/williamsuppi-QA/mercado-livre-busca-cypress.git
cd mercado-livre-busca-cypress
```

2. **Instalar as dependências**

```bash
npm install
```

3. **Abrir o Cypress em modo interativo**

```bash
npx cypress open
```

4. **(Opcional) Rodar os testes em modo headless**

```bash
npx cypress run
```

---

## Estrutura do projeto

```text
.
├── cypress
│   ├── e2e
│   │   └── mercado_livre_busca.cy.js
│   ├── fixtures
│   ├── support
│   │   ├── e2e.js
│   │   └── commands.js
├── cypress.config.js        # ou cypress.config.mjs / cypress.config.ts
├── package.json
└── README.md
```

---

## Cenário de teste implementado

**Título:** Busca de produto no Mercado Livre

**Fluxo testado:**

1. Acessar a página inicial do Mercado Livre.
2. Digitar o termo `"Monitor Gamer"` no campo de busca.
3. Submeter a pesquisa.
4. Validar que a aplicação navegou para a página de resultados no domínio `lista.mercadolivre.com.br`.
5. Entrar no contexto do subdomínio de resultados utilizando `cy.origin`.
6. Verificar que a URL da página de resultados contém o caminho `/monitor-gamer`.
7. Validar que ao menos um item de produto é exibido na lista de resultados.

---

## Detalhes técnicos relevantes

### Uso de `cy.origin` (cross-origin)

O Mercado Livre utiliza subdomínios diferentes para:

- Página inicial: `https://www.mercadolivre.com.br/`
- Página de resultados de busca: `https://lista.mercadolivre.com.br/`

Por questões de segurança, o Cypress trata domínios diferentes como contextos separados.  
Para conseguir interagir com o conteúdo da página de resultados, foi utilizado o comando:

```js
cy.origin('https://lista.mercadolivre.com.br', () => {
  // comandos executados no contexto do subdomínio de resultados
});
```

Isso permite que o teste continue executando ações e asserções dentro do novo domínio.

### Sincronização com a navegação

Para garantir que a página de resultados estava carregada antes de interagir com os elementos, foram usadas asserções de URL:

- No domínio principal:

```js
cy.url().should('include', 'lista.mercadolivre.com.br');
cy.url().should('include', 'monitor-gamer');
```

- Dentro do `cy.origin`:

```js
cy.url().should('include', 'https://lista.mercadolivre.com.br/monitor-gamer');
```

Em seguida, o teste valida a presença de um item de produto:

```js
cy.get('.ui-search-layout__item', { timeout: 10000 })
  .first()
  .should('be.visible');
```

Isso confirma que a página de resultados está carregada e exibindo produtos.

---

## Teste implementado

O teste principal está localizado em:

`cypress/e2e/mercado_livre_busca.cy.js`

Ele realiza:

- Abertura da home do Mercado Livre.
- Busca pelo termo `"Monitor Gamer"`.
- Validação da navegação para a página de resultados.
- Validação de pelo menos um resultado de produto visível.

---

## Possíveis evoluções

Algumas melhorias futuras que podem ser implementadas:

- Parametrizar o termo de busca (ex.: ler de uma fixture ou variável de ambiente).
- Testar outros termos de busca e diferentes categorias de produtos.
- Validar informações específicas dos resultados (nome, preço, link).
- Adicionar cenários negativos (ex.: busca por termo inexistente).
- Integrar o projeto a um pipeline de CI (GitHub Actions, GitLab CI, etc.).

---

## Sobre o projeto

Este projeto foi desenvolvido com foco em automação de testes de interface usando Cypress, aplicado em um cenário real (site do Mercado Livre), para compor um portfólio de QA.