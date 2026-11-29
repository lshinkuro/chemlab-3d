import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const PAGES = ['/', '/materi', '/materi/atom-unsur', '/materi?jenjang=kuliah', '/materi/kd-kuantum', '/materi/ko-stereokimia', '/materi/ka-spektrofotometri', '/materi/bk-enzim', '/lab', '/lab/campur', '/lab/nyala', '/lab/minyak', '/lab/air', '/lab/volta', '/lab/partikel', '/praktikum', '/praktikum/titrasi', '/tabel', '/serba-serbi', '/setarakan', '/detektif', '/detektif/tahu', '/profil', '/tentang', '/privasi', '/guru']

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('chemlab-settings', JSON.stringify({ state: { tutorialSeen: true, sound: false }, version: 0 })))
})

for (const path of PAGES) {
  test(`no WCAG A/AA violations on ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' }) // measure settled colours, not a bubble mid fade-in
    await page.goto(path)
    await page.locator('main h1').first().waitFor()
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).exclude('canvas').analyze()
    const summary = violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× ${v.nodes[0]?.target.join(' ')}`)
    expect(summary).toEqual([])
  })
}
