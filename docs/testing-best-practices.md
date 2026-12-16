# Boas práticas de testes

Orientações gerais que podem ser aplicadas conforme os recursos disponíveis em cada ferramenta e projeto:

Nos exemplos de Playwright Test, considere `import { test, expect } from '@playwright/test';`. A função `formatZipCode` é ilustrativa e representa uma função importada da aplicação sob teste.

- Prefira localizar elementos por atributos que expressem seu significado para a pessoa usuária, como papel e nome acessível. Evite depender de detalhes visuais ou estruturais frágeis; quando não houver um locator semântico adequado, escolha um identificador estável.

  ```js
  const saveButton = page.getByRole('button', { name: 'Salvar' });
  // Se não houver um locator semântico adequado:
  const promoCode = page.getByTestId('promo-code');
  ```

- Verifique resultados observáveis para a pessoa usuária. Quando a ferramenta oferecer asserções com novas tentativas automáticas, prefira-as a pausas fixas para aguardar a interface.

  ```js
  await expect(page.getByRole('status')).toHaveText('Alterações salvas');
  ```

  A asserção aguarda o texto esperado; evite substituir essa espera por `page.waitForTimeout(1000)`.

- Aguarde explicitamente operações assíncronas que controlam o fluxo do teste, evitando que a execução avance antes de seus resultados.

  ```js
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  ```

- Mantenha cada teste dependente apenas dos recursos de que precisa. No Playwright Test, por exemplo, receba a fixture `page` apenas nos testes que interagem com uma página.

  ```js
  test('abre a página inicial', async ({ page }) => {
    await page.goto('https://example.com');
  });

  test('formata um CEP', () => {
    expect(formatZipCode('01001000')).toBe('01001-000');
  });
  ```

Os exemplos são ilustrativos e não representam cenários já implementados neste projeto.
