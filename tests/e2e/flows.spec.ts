import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.getItem('chemlab-settings') ?? localStorage.setItem('chemlab-settings', JSON.stringify({ state: { tutorialSeen: true, sound: false }, version: 0 })))
})

test('first visit shows the tutorial and it can be skipped', async ({ page }) => {
  await page.addInitScript(() => localStorage.removeItem('chemlab-settings'))
  await page.goto('/')
  await expect(page.getByRole('dialog', { name: 'Selamat datang di ChemLab!' })).toBeVisible()
  await page.getByRole('button', { name: 'Lewati' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kimia SMA')
})

test('navigates with real URLs, sets titles, and old #/ links still work', async ({ page, isMobile }) => {
  await page.goto('/')
  if (isMobile) await page.getByRole('button', { name: /Menu/ }).click()
  await page.getByRole('link', { name: /Materi/ }).first().click()
  await expect(page).toHaveURL(/\/materi$/)
  await expect(page).toHaveTitle(/Materi Kimia SMA/)
  await page.goto('/#/tabel')
  await expect(page).toHaveURL(/\/tabel$/)
  await expect(page.getByRole('heading', { name: 'Tabel Periodik' })).toBeVisible()
})

test('guided recipe: elephant toothpaste can be finished by following the glowing steps', async ({ page }) => {
  await page.goto('/lab/campur/elephant-toothpaste')
  const h2o2 = page.getByRole('button', { name: /Hidrogen Peroksida/ })
  await expect(h2o2).toHaveClass(/glow/) // the current step's ingredient is highlighted
  await h2o2.click()
  const ki = page.getByRole('button', { name: /Kalium Iodida/ })
  await expect(ki).toHaveClass(/glow/)
  await ki.click()
  await expect(page.getByText('Berhasil!')).toBeVisible()
  await expect(page.getByRole('heading', { name: /Pasta Gigi Gajah/ }).last()).toBeVisible()
  await expect(page.getByText(/Sumber:/)).toBeVisible()
})

test('lesson: pre-test, then a 5-question shuffled quiz with a score', async ({ page }) => {
  await page.goto('/materi/stoikiometri')
  const pre = page.locator('.pretest')
  for (let i = 0; i < 3; i++) await pre.locator('.question').nth(i).locator('.option').first().click()
  await expect(pre.getByText('Skor awalmu')).toBeVisible()
  const quiz = page.locator('.quiz')
  await expect(quiz.locator('.question')).toHaveCount(5)
  for (let i = 0; i < 5; i++) await quiz.locator('.question').nth(i).locator('.option').first().click()
  await expect(quiz.getByText(/Skor: \d\/5/)).toBeVisible()
})

test('periodic table search and element card', async ({ page }) => {
  await page.goto('/tabel')
  await page.getByRole('searchbox', { name: 'Cari unsur' }).fill('emas')
  await page.getByRole('button', { name: /79 Au Emas/ }).click()
  await expect(page.locator('.element-card')).toContainText('Emas')
  await expect(page.locator('.element-card')).toContainText('[Xe] 4f¹⁴ 5d¹⁰ 6s¹')
})

test('settings: larger text is applied and remembered', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Pengaturan' }).click()
  await page.getByRole('button', { name: 'Besar', exact: true }).click()
  await page.getByRole('button', { name: 'Selesai' }).click()
  await page.reload()
  expect(await page.evaluate(() => document.documentElement.style.fontSize)).toBe('115%')
})
