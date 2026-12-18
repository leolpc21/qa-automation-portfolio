# Playwright - Zombie+

Projeto de estudo baseado em um curso de Playwright, JavaScript e automação de testes. Contém a estrutura inicial gerada pelo Playwright e o primeiro teste E2E implementado para o cadastro de lead na aplicação Zombie+.

## Objetivo

Aprender e aplicar automação de testes E2E e de API com Playwright ao longo do curso. Os cenários e decisões de arquitetura serão documentados conforme forem realmente desenvolvidos.

## Tecnologias

- JavaScript (ES modules)
- Node.js e npm
- Playwright Test (`@playwright/test`, dependência declarada `^1.66.0`)

## Estado atual

- `playwright.config.js` configura testes em `tests/`, relatório HTML e execução no Chromium.
- `tests/leads.spec.js` cobre o cadastro de um lead na fila de espera.
- `tests/example.spec.js` foi removido porque não testava a aplicação Zombie+.
- Os testes remanescentes podem ser executados contra a aplicação local em `http://localhost:3000/`.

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
- `getByTestId('modal')` localiza elementos pelo atributo `data-testid`.
- `locator('#name')`, `locator('input[name=name]')` e seletores semelhantes permitem localizar elementos por CSS quando não há um locator semântico adequado.
- `getByPlaceholder('Seu email principal')` localiza campos pelo texto do placeholder.
- Expressões regulares, como `/Aperte o play/`, podem localizar parte do texto acessível ou exibido por um elemento.
- XPath pode localizar elementos pelo texto no HTML, por exemplo `//button[text()="Aperte o play... se tiver coragem"]`.
- `getByRole('heading')` localiza cabeçalhos e `getByText()` localiza elementos pelo conteúdo textual.
- `fill()` preenche campos de entrada e `click()` executa a interação sobre o elemento localizado.
- `expect(locator).toHaveText()` verifica o texto exibido pelo elemento.
- `expect(locator).toBeHidden({ timeout: 5000 })` verifica que o elemento deixou de estar visível dentro do tempo informado.

## Relatórios

A configuração usa o reporter HTML. Após executar os testes, abra o relatório com `npx playwright show-report`. As pastas de resultados e relatórios são geradas localmente e estão no `.gitignore` do projeto.

## Limitações e próximos passos

Este é um registro inicial: não há ainda testes de funcionalidades do Zombie+, integração com API, banco de dados ou pipeline de CI implementados. A cobertura, a arquitetura, os pré-requisitos específicos da aplicação e as melhorias futuras serão atualizados conforme o curso avançar e as decisões forem confirmadas.

As orientações reutilizáveis estão em [Boas práticas de testes](../../docs/testing-best-practices.md).
