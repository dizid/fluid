// Keyboard users (T-0636 round 8): the header is sticky, so a control that Shift+Tab
// scrolls up to must land below it, not under it. Before the fix the purchase tick box
// (and links, quiz answers) ended up fully hidden under the header.
import { test, expect, type Page } from '@playwright/test'

// A returning visitor: 18+ already confirmed and all 5 quiz answers saved in this browser
async function returningVisitorWithAnswers(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('visitor', JSON.stringify({ isAgeVerified: true }))
    localStorage.setItem('guide', JSON.stringify({
      answers: { for: 'partner', goal: 'explore', exp: 'some', barrier: 'words', pace: 'medium' }
    }))
  })
}

async function headerBottom(page: Page) {
  return page.locator('header.header').evaluate(el => el.getBoundingClientRect().bottom)
}

test('Shift+Tab from "Get my PDF" shows the withdrawal tick box below the header', async ({ page }) => {
  await returningVisitorWithAnswers(page)
  await page.goto('/guide')
  const buy = page.getByRole('button', { name: /Get my PDF/ })
  await expect(buy).toBeVisible()

  // Like a keyboard user coming back up from the bottom of the page
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await buy.focus()
  await page.keyboard.press('Shift+Tab')

  const waiver = page.getByRole('checkbox', { name: /14-day right of withdrawal/ })
  await expect(waiver).toBeFocused()
  const waiverTop = await waiver.evaluate(el => el.getBoundingClientRect().top)
  expect(waiverTop).toBeGreaterThanOrEqual(await headerBottom(page))
})

test('the header height is shared for focus scrolling, also when its links wrap', async ({ page }) => {
  await returningVisitorWithAnswers(page)
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/modules')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const shared = await page.evaluate(() => document.documentElement.style.getPropertyValue('--header-h'))
  expect(shared).toBe(`${Math.round(await headerBottom(page))}px`)
})
