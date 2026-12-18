// @ts-check
import { test, expect } from '@playwright/test';

test('deve cadastrar um lead na fila de espera', async ({ page }) => {
  await page.goto('http://localhost:3000/');

  // Usando xpath para clicar no botão
  // await page.click('//button[text()="Aperte o play... se tiver coragem"]')

  await page.getByRole('button', { name: 'Aperte o play... se tiver coragem' })
    .click()

  await expect(
    page.getByTestId('modal')
      .getByRole('heading')
  ).toHaveText('Fila de espera')

  // Usando parte do texto, com expressão regular
  //await page.getByRole('button', { name: /Aperte o play/ }).click()

  await page.locator('#name')
    .fill('Leonardo Costa')

  // Usando função getByPlaceholder para identificar elementos pelo placeholder
  // await page.getByPlaceholder('Seu nome completo').fill('Leo')

  await page.getByPlaceholder('Seu email principal')
    .fill('leolpc21@gmail.com')

  await page.getByTestId('modal')
    .getByText('Quero entrar na fila!')
    .click()

  // Forma para conseguir pegar o html do toast
  // await page.getByText('seus dados conosco').click()
  // const content = await page.content()
  // console.log(content)

  const message = 'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!'

  await expect(
    page.locator('.toast')
      .getByText(message)
  ).toBeVisible()

  await expect(
    page.locator('.toast')
  ).toBeHidden({ timeout: 5000 })
})