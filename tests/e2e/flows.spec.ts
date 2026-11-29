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

test('English: language switch translates the interface and names', async ({ page, isMobile }) => {
  await page.goto('/tabel')
  await page.getByRole('button', { name: 'Pengaturan' }).click()
  await page.getByRole('button', { name: 'English' }).click()
  await page.getByRole('button', { name: 'Done', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Periodic Table')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.getByRole('searchbox').fill('gold')
  await page.getByRole('button', { name: /79 Au Gold/ }).click()
  await expect(page.locator('.element-card h2')).toHaveText('Gold')
  await page.goto('/lab/campur')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What shall we make today?')
  await expect(page.getByText('Elephant Toothpaste')).toBeVisible()
  if (isMobile) await page.getByRole('button', { name: /Menu/ }).click()
  await expect(page.getByRole('link', { name: /Lessons/ }).first()).toBeVisible()
})

test('no page-level horizontal scroll on key pages', async ({ page }) => {
  for (const path of ['/', '/materi/atom-unsur', '/lab/campur', '/tabel', '/serba-serbi', '/setarakan', '/praktikum/titrasi', '/profil']) {
    await page.goto(path)
    await page.locator('main h1').first().waitFor()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow, path).toBeLessThanOrEqual(1)
  }
})

test('element cards and chapters show attributed photos', async ({ page }) => {
  await page.goto('/tabel')
  const card = page.locator('.element-card')
  await expect(card.locator('img')).toHaveAttribute('src', /wikimedia\.org/)
  await expect(card.locator('figcaption')).toContainText('Wikimedia Commons')
  await page.goto('/materi/koloid')
  await expect(page.locator('.lesson-photo figcaption a').first()).toHaveAttribute('href', /wikimedia|wikipedia/)
})

test('balancing water earns XP, starts a streak and counts toward the daily challenge', async ({ page }) => {
  await page.goto('/setarakan')
  await page.getByRole('button', { name: 'Periksa' }).click()
  await expect(page.locator('.bubble')).toContainText('Belum setara')
  await page.getByRole('button', { name: 'Tambah koefisien H2', exact: true }).click()
  await page.getByRole('button', { name: 'Tambah koefisien H2O' }).click()
  await page.getByRole('button', { name: 'Periksa' }).click()
  await expect(page.locator('.bubble')).toContainText('Setara!')
  await expect(page.getByText('1/25 setara')).toBeVisible()
  await page.goto('/')
  await expect(page.getByRole('heading', { name: '1 hari beruntun' })).toBeVisible()
})

test('refinery: heating separates every fraction, then cracking makes more petrol', async ({ page }) => {
  await page.goto('/lab/minyak')
  await page.getByRole('button', { name: /Panaskan minyak mentah/ }).click()
  await expect(page.getByText('7/7 fraksi')).toBeVisible({ timeout: 30_000 }) // ~6 s of heating, slower when the suite renders WebGL in parallel
  await page.getByRole('button', { name: /Pecah solar jadi bensin/ }).click()
  await expect(page.getByRole('heading', { name: 'Cracking (perengkahan)' })).toBeVisible()
})

test('water treatment: steps unlock in order and end with drinkable readings', async ({ page }) => {
  await page.goto('/lab/air')
  await expect(page.getByRole('button', { name: /kaporit/ })).toBeDisabled()
  for (const step of [/tawas/, /Diamkan/, /saringan/, /kapur/, /kaporit/]) await page.getByRole('button', { name: step }).click()
  await expect(page.getByText('1 NTU (layak')).toBeVisible()
})

test('fruit battery: two zinc-copper lemons are not enough for the LED, three are', async ({ page }) => {
  await page.goto('/lab/volta')
  await page.getByRole('button', { name: '2', exact: true }).click()
  await expect(page.getByText('⚫ LED padam')).toBeVisible()
  await page.getByRole('button', { name: '3', exact: true }).click()
  await expect(page.getByText('💡 LED menyala')).toBeVisible()
})

test('hand pouring: tilt the held bottle and the beaker fills only while it pours', async ({ page }) => {
  await page.goto('/lab/campur/bebas')
  await page.getByRole('button', { name: /Tangan/ }).click()
  await page.getByRole('button', { name: /^Air/ }).first().click()
  const tilt = page.getByRole('slider', { name: /Kemiringan/ })
  await expect(page.getByText('Belum mengalir')).toBeVisible()
  await tilt.fill('2.2')
  await expect(page.getByText(/Mengalir deras/)).toBeVisible()
  await page.waitForTimeout(1500)
  await tilt.fill('0')
  await page.waitForTimeout(700) // the bottle swings back upright for a moment
  const volume = page.locator('dt', { hasText: 'Volume' }).locator('xpath=following-sibling::dd[1]')
  await expect(volume).not.toHaveText(/^0\.0 mL/)
  const after = await volume.textContent()
  await page.waitForTimeout(800)
  await expect(volume).toHaveText(after!) // upright bottle: nothing more flows
})

test('particle simulation: products form over time and heat shifts the NO₂ equilibrium', async ({ page }) => {
  await page.goto('/lab/partikel')
  const product = page.locator('dt', { hasText: 'Produk AB' }).locator('xpath=following-sibling::dd[1]')
  await page.getByRole('slider', { name: /Suhu/ }).fill('500')
  await expect(product).not.toHaveText('0', { timeout: 15_000 })
  await page.getByRole('button', { name: /Kesetimbangan/ }).click()
  await expect(page.getByText(/NO₂ \d+%/)).toBeVisible()
})

test('detective: gather evidence, a wrong accusation costs stars, the right one closes the case', async ({ page }) => {
  await page.goto('/detektif/tahu')
  await page.getByRole('button', { name: /Mulai menyelidiki/ }).click()
  await page.getByRole('group', { name: 'Sampel' }).getByRole('button', { name: 'Tahu Bu Ani' }).click()
  await page.getByRole('button', { name: /Pereaksi Schiff/ }).click()
  await expect(page.getByText('positif aldehid').first()).toBeVisible()
  await expect(page.getByText('Sisa jatah uji: 5')).toBeVisible()
  await page.locator('.case-options').getByRole('button', { name: 'Tahu Pak Joko' }).click()
  await page.locator('.case-options').getByRole('button', { name: 'Tahu Bu Ani' }).click()
  await expect(page.getByRole('heading', { name: /⭐☆☆ Kasus ditutup!/ })).toBeVisible()
})

test('university track: the level switch lists Kimia Dasar chapters numbered KD', async ({ page }) => {
  await page.goto('/materi')
  await page.getByRole('button', { name: /Kuliah/ }).click()
  await expect(page).toHaveURL(/jenjang=kuliah/)
  await page.getByRole('link', { name: /KD 4/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mekanika Kuantum')
  await expect(page.getByText(/KD 4 · Kuliah: Kimia Dasar/)).toBeVisible()
})

test('university track: organic chemistry chapters are numbered KO', async ({ page }) => {
  await page.goto('/materi?jenjang=kuliah')
  await expect(page.getByRole('heading', { name: /KO · Kimia Organik/ })).toBeVisible()
  await page.getByRole('link', { name: /KO 4/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Stereokimia')
  await expect(page.getByText(/KO 4 · Kuliah: Kimia Organik/)).toBeVisible()
})

test('university track: analytical chemistry chapters are numbered KA', async ({ page }) => {
  await page.goto('/materi?jenjang=kuliah')
  await page.getByRole('link', { name: /KA 8/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Spektrofotometri UV-Vis')
  await expect(page.getByText(/KA 8 · Kuliah: Kimia Analitik/)).toBeVisible()
})

test('university track: physical, inorganic and biochemistry courses are listed with their own codes', async ({ page }) => {
  await page.goto('/materi?jenjang=kuliah')
  for (const heading of [/KF · Kimia Fisik/, /KN · Kimia Anorganik/, /BK · Biokimia/]) await expect(page.getByRole('heading', { name: heading })).toBeVisible()
  await page.getByRole('link', { name: /KN 7/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Teori Medan Kristal')
  await expect(page.getByText(/KN 7 · Kuliah: Kimia Anorganik/)).toBeVisible()
})
