import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

const source = await readFile(new URL('../desktop/plugin.js', import.meta.url), 'utf8')

// Emulate only the renderer's exported theme area and layout signals.
function fixture() {
  const props = new Map(), attrs = new Set(), observers = []
  const root = {
    dataset: { shell: 'portal', hermesTheme: 'hermes-argent' },
    style: {setProperty: (k,v) => props.set(k,v), removeProperty: k => props.delete(k)},
    hasAttribute: k => k === 'data-sessions-docked',
    toggleAttribute: (k,on) => on ? attrs.add(k) : attrs.delete(k),
    removeAttribute: k => attrs.delete(k)
  }
  class Observer {
    constructor(fn) { this.fn = fn; observers.push(this) }
    observe() { this.active = true }
    unobserve() {}
    disconnect() { this.active = false }
  }
  let pending, link, teardown, registration
  const surface = {
    clientHeight: 880, empty: true, approval: false,
    querySelector(selector) { return selector.includes('empty-host') ? this.empty : this.approval }
  }
  const dock = { offsetWidth: 778, offsetHeight: 148, closest: () => surface, append: el => { link = el } }
  const document = {
    documentElement: root, body: {}, docks: [dock],
    querySelector: sel => sel.includes('rail-core') ? {offsetHeight: 192} : {offsetWidth: 312},
    querySelectorAll() { return this.docks },
    createElement: () => ({dataset:{},remove() {link = undefined}})
  }
  const script = source.replace("import { THEMES_AREA } from '@hermes/plugin-sdk'", "const THEMES_AREA = 'themes'")
    .replace('export default {', 'globalThis.plugin = {')
  const context = { document, MutationObserver: Observer, ResizeObserver: Observer,
    requestAnimationFrame(fn) { pending = fn; return 1 }, cancelAnimationFrame() { pending = null } }
  vm.runInNewContext(script, context)
  context.plugin.register({register(item) { registration = item }, onDispose(fn) { teardown = fn }})
  return {attrs, root, props, dock, surface, document, observers, registration, teardown,
    link: () => link, update() { observers.at(-1).fn(); pending() }}
}

test('registers a dual-mode desktop theme without an external runtime', () => {
  const {registration: {area, data}} = fixture()
  assert.equal(area, 'themes')
  assert.equal(data.label, 'Hermes Argent')
  assert.equal(data.colors.background, '#ffffff')
  assert.equal(data.darkColors.background, '#181818')
  // The SVG namespace is an element identifier and never loads a resource.
  assert.doesNotMatch(source.replaceAll('http://www.w3.org/2000/svg', ''), /window\.hermesDesktop|\bfetch\(|localStorage|https?:\/\//)
})
test('moves the composer after a send and makes room for approvals and long input', () => {
  const f = fixture()
  assert.equal(f.props.get('--hc-width'), '312px')
  assert.ok(f.attrs.has('data-hc-home'))
  for (const change of [{empty:false}, {empty:true, approval:true}, {approval:false}]) {
    Object.assign(f.surface,change)
    f.update()
    assert.equal(f.attrs.has('data-hc-home'), f.surface.empty && !f.surface.approval)
  }
  f.dock.offsetHeight = 400
  f.update()
  assert.ok(!f.attrs.has('data-hc-home'))
  f.document.docks.push(f.dock)
  f.update()
  assert.ok(!f.attrs.has('data-hc-single'))
  assert.equal(f.link(), undefined)
})
test('switching away, reactivating and unloading leave no layout helpers behind', () => {
  const f = fixture()
  for (const theme of ['portal','hermes-argent']) {
    f.root.dataset.hermesTheme = theme
    f.update()
    assert.equal(Boolean(f.link()), theme === 'hermes-argent')
    assert.equal(f.attrs.has('data-hc-rail'), theme === 'hermes-argent')
  }
  f.teardown()
  assert.equal(f.attrs.size + f.props.size, 0)
  assert.equal(f.link(), undefined)
  assert.ok(f.observers.every(x => !x.active))
})
