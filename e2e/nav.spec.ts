import { test, expect } from '@playwright/test'

test('basic navigation', async ({ page }) => {
      await page.goto('http://localhost:3000/')
      await expect(page).toHaveTitle(/Cyber Aware Group/i)
      await expect(page.getByRole('navigation')).toBeVisible()
      await page.getByRole('button', { name: 'Toggle Menu' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
})