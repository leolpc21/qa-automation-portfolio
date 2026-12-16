# Playwright - Zombie+

Projeto de estudo baseado em um curso de Playwright, JavaScript e automação de testes. No momento, contém a estrutura inicial gerada pelo Playwright e os testes de exemplo do próprio framework; ainda não há cenários da aplicação Zombie+ implementados.

## Objetivo

Aprender e aplicar automação de testes E2E e de API com Playwright ao longo do curso. Os cenários e decisões de arquitetura serão documentados conforme forem realmente desenvolvidos.

## Tecnologias

- JavaScript (ES modules)
- Node.js e npm
- Playwright Test (`@playwright/test`, dependência declarada `^1.66.0`)

## Estado atual

- `playwright.config.js` configura testes em `tests/`, relatório HTML e projetos para Chromium, Firefox e WebKit.
- `tests/example.spec.js` contém os exemplos iniciais: verificação do título da documentação do Playwright e navegação pelo link “Get started”.
- Os exemplos testam `playwright.dev`, não a aplicação Zombie+.

## Pré-requisitos

- Node.js e npm instalados.
- Navegadores usados pelo Playwright instalados. Se necessário, execute `npx playwright install` na pasta deste projeto.

## Execução

Na pasta `projects/playwright-zombieplus-automation/`:

```bash
npm install
npx playwright install
npx playwright test
```

Opções úteis:

```bash
npx playwright test --headed
npx playwright test --ui
npx playwright test --debug
npx playwright show-report
```

- `--headed` abre o navegador visivelmente; sem essa opção, os testes rodam em modo headless por padrão.
- `--ui` abre a interface interativa do Playwright para explorar e executar testes.
- `--debug` inicia o modo de depuração com o Playwright Inspector, permitindo avançar pelas ações.
- `show-report` abre o relatório HTML gerado pela execução.

O comando `npm init playwright@latest` inicia a configuração de um projeto usando o inicializador na versão `latest` disponível naquele momento. Ele não significa que as dependências do projeto serão atualizadas automaticamente para sempre; as versões instaladas ficam registradas no `package.json` e no lockfile.

## Aprendizados até aqui

- `test()` define um teste; `test.describe()` pode agrupar testes, mas não é obrigatório.
- O Playwright Test fornece fixtures, como `page`, ao teste. Receber `({ page })` é necessário quando o teste vai usar essa fixture, mas não em todos os testes.
- Ações e asserções do Playwright são assíncronas. `async` e `await` são usados para aguardar sua conclusão; o `await` é necessário nas chamadas assíncronas que o teste precisa aguardar.
- `page.goto(url)` navega para uma URL.
- `page.getByRole(role, { name })` localiza um elemento por seu papel acessível e nome acessível, por exemplo, um link chamado “Get started”.
- `locator.click()` realiza o clique e aguarda as condições de interação do elemento.
- `expect(page).toHaveTitle(...)` verifica o título da página, correspondente ao `<title>` exibido na aba do navegador. Uma string verifica o título esperado; uma expressão regular permite verificar um padrão ou trecho.
- `expect(locator).toBeVisible()` verifica se o elemento localizado está visível. As asserções web do Playwright tentam novamente até passar ou atingir o timeout.

## Relatórios

A configuração usa o reporter HTML. Após executar os testes, abra o relatório com `npx playwright show-report`. As pastas de resultados e relatórios são geradas localmente e estão no `.gitignore` do projeto.

## Limitações e próximos passos

Este é um registro inicial: não há ainda testes de funcionalidades do Zombie+, integração com API, banco de dados ou pipeline de CI implementados. A cobertura, a arquitetura, os pré-requisitos específicos da aplicação e as melhorias futuras serão atualizados conforme o curso avançar e as decisões forem confirmadas.

As orientações reutilizáveis estão em [Boas práticas de testes](../../docs/testing-best-practices.md).
