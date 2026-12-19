import { test, expect } from '@playwright/test'

test('adds two numbers in the production build', async ({ page }) => {
  await page.goto('/')
  const display = page.locator('.display')
  await expect(display).toHaveText('0')
  for (const key of ['2', '+', '3', '=']) {
    await page.getByText(key, { exact: true }).click()
  }
  await expect(display).toHaveText('5')
})

test('clears a calculation and multiplies', async ({ page }) => {
  await page.goto('/')
  const click = key => page.locator('li').filter({ hasText: new RegExp('^' + key + '$') }).click()
  await click('9')
  await click('AC')
  await expect(page.locator('.display')).toHaveText('0')
  await click('4')
  await page.getByText('*', { exact: true }).click()
  await click('3')
  await click('=')
  await expect(page.locator('.display')).toHaveText('12')
})
