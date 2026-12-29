// Optional integration check against a packaged Hermes UI. No gateway, user
// profile, storage files or real desktop bridge are exposed to the test.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)('playwright')
const base = path.resolve(process.env.HERMES_WEBAPP ||
  '/Applications/Hermes Agent.app/Contents/Resources/agent-payload/hermes-agent/apps/desktop/dist-webapp')
const source = fs.readFileSync(new URL('../../desktop/plugin.js', import.meta.url), 'utf8')
  .replace("import { THEMES_AREA } from '@hermes/plugin-sdk'", "const THEMES_AREA = 'themes'")
  .replace('export default {', 'return {')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const page = await browser.newPage({
  viewport: { width: 1320, height: 880 }, serviceWorkers: 'block', colorScheme: 'light',
  deviceScaleFactor: 2
})
page.setDefaultTimeout(5000)
await page.route('**/*', route => {
  const url = new URL(route.request().url())
  const file = path.join(base, url.pathname === '/' ? 'index.html' : url.pathname)
  if (url.origin !== 'http://localhost' || !file.startsWith(base + path.sep)) return route.abort()
  if (fs.statSync(file, { throwIfNoEntry: false })?.isFile()) return route.fulfill({ path: file })
  return route.fulfill({ status: 404, json: {} })
})
await page.routeWebSocket('**/*', ws => ws.close())

const rail = page.locator('[data-hc-settings-nav]')
const home = page.locator('[data-slot=settings-home]')
const settings = page.locator('[data-slot=global-nav-settings]')
const errors = []
async function apply(dark) {
  await page.emulateMedia({ colorScheme: dark ? 'dark' : 'light' })
  // Allow the shell to apply its default scheme before simulating the
  // plugin loader's palette mapping and stylesheet registration.
  await page.waitForTimeout(500)
  await page.evaluate(({ source, dark }) => {
    if (!window.testTheme) {
      new Function(source)().register({
        register({ data }) { window.testTheme = data },
        onDispose(fn) { window.unloadTheme = fn }
      })
      const style = document.createElement('style')
      style.textContent = window.testTheme.customCSS
      document.head.append(style)
    }
    const root = document.documentElement
    root.classList.toggle('dark', dark)
    root.style.colorScheme = dark ? 'dark' : 'light'
    root.dataset.hermesTheme = window.testTheme.name
    const colors = dark ? window.testTheme.darkColors : window.testTheme.colors
    const seeds = {
      'background-seed': colors.background, 'sidebar-seed': colors.sidebarBackground,
      'elevated-seed': colors.popover, 'card-seed': colors.card, 'bubble-seed': colors.userBubble
    }
    for (const [key, val] of Object.entries({ ...colors, ...seeds })) {
      root.style.setProperty('--theme-' + key.replace(/[A-Z]/g, m => '-' + m.toLowerCase()), val)
    }
  }, { source, dark })
}
async function select(name) {
  const item = rail.getByRole('button', { name, exact: true })
  await item.click()
  if (name === 'Back to app') return rail.waitFor({ state: 'detached' })
  await rail.locator('button[aria-current=page]').filter({ hasText: name }).waitFor()
  assert.equal(await page.locator('.portal-page-header-title h1').innerText(),
    name === 'Overview' ? 'Settings' : name)
}
async function capture(name) {
  if (!process.env.SCREENSHOTS) return
  await page.evaluate(() => document.fonts.ready)
  await page.mouse.move(10, 10)
  await page.waitForTimeout(400)
  await page.screenshot({ path: path.join(process.env.SCREENSHOTS, name + '.png') })
}
try {
  await page.goto('http://localhost/')
  await settings.waitFor()
  // Offline startup may report an unavailable desktop API before registration.
  await page.waitForTimeout(1000)
  page.on('pageerror', error => errors.push(error.message))
  await apply(false)
  await page.keyboard.press('Escape')
  await settings.evaluate(button => button.click())
  await rail.waitFor()
  assert.deepEqual(await rail.locator('[data-page]:not([data-page=""])').allTextContents(),
    await home.locator('button.settings-home-row .global-settings-link-row-title').allTextContents())
  await capture('settings-light')
  await page.locator('.settings-home-search').click()
  await page.locator('[data-slot=command-input]').waitFor()
  await page.keyboard.press('Escape')
  await select('Appearance')
  await capture('appearance-light')
  await apply(true)
  await rail.locator('[aria-current=page]').filter({ hasText: 'Appearance' }).waitFor()
  await capture('appearance-dark')
  await select('Notifications')
  await capture('notifications-dark')
  const toggle = page.locator('[data-hc-settings] [role=switch]').first()
  const before = await toggle.getAttribute('aria-checked')
  await toggle.click()
  await page.waitForFunction(previous =>
    document.querySelector('[data-hc-settings] [role=switch]').getAttribute('aria-checked') !== previous, before)
  await toggle.click()
  await page.setViewportSize({ width: 900, height: 680 })
  await rail.waitFor()
  assert.ok((await rail.boundingBox()).width >= 224)
  await page.setViewportSize({ width: 820, height: 680 })
  await rail.waitFor({ state: 'hidden' })
  await page.locator('[data-slot=overlay-back]').click()
  await home.waitFor()
  await page.setViewportSize({ width: 1320, height: 880 })
  await select('Keyboard Shortcuts')
  await select('Overview')
  await capture('settings-dark')
  await select('Back to app')
  await settings.evaluate(button => button.click())
  await rail.waitFor()
  assert.equal(await rail.count(), 1)
  await page.evaluate(() => window.unloadTheme())
  assert.equal(await page.locator('[data-hc-settings], [data-hc-settings-nav]').count(), 0)
  assert.deepEqual(errors, [])
  console.log('Settings checks passed in the offline Hermes renderer.')
} finally {
  await browser.close()
}
