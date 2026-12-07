import { expect, test } from '@playwright/test'

const PRODUCTION = 'https://vrcww.com'

/**
 * The app answers at `vrcww.com`, `pages.dev` and `develop.vrcww.com` with the
 * same pages, so each page has to tell Google which of them is the original.
 */
test.describe('the canonical URL each page declares', () => {
  for (const [path, canonical] of [
    ['/', PRODUCTION],
    ['/terms', `${PRODUCTION}/terms`],
    ['/privacy', `${PRODUCTION}/privacy`],
    ['/guide', `${PRODUCTION}/guide`],
  ] as const) {
    test(`${path} points at itself on vrcww.com`, async ({ page }) => {
      await page.goto(path)

      await expect(
        page.locator('link[rel="canonical"]').first(),
      ).toHaveAttribute('href', canonical)
    })
  }
})
