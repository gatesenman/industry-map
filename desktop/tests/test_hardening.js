'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('fs')
const os = require('os')
const path = require('path')
const { safeAppFile, safeJoin } = require('../safe-path')

test('safeAppFile keeps app:// static files inside the web root', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'im-web-'))
  fs.writeFileSync(path.join(root, 'index.html'), 'ok')
  const sibling = path.join(path.dirname(root), 'webkit-secret.js')
  fs.writeFileSync(sibling, 'pwned')
  assert.equal(safeAppFile(root, '/'), path.join(root, 'index.html'))
  assert.equal(safeAppFile(root, '/index.html'), path.join(root, 'index.html'))
  assert.equal(safeAppFile(root, '/../' + path.basename(sibling)), null)
  assert.equal(safeAppFile(root, '/../../etc/passwd'), null)
  // The old startsWith(root) check would treat "/home/box/webkit" as inside "/home/box/web"
  const web = path.join(root, 'web')
  fs.mkdirSync(web)
  fs.writeFileSync(path.join(root, 'webkit-escape.txt'), 'no')
  assert.equal(safeAppFile(web, '../webkit-escape.txt'), null)
  assert.equal(safeAppFile(web, '/index.html'), path.join(web, 'index.html'))
})

const { Updater, DATA_FILES } = require('../updater')

test('resolveFile and rollback stay inside the data directories', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'im-data-'))
  const bundled = path.join(root, 'bundled')
  const seed = path.join(root, 'seed')
  const user = path.join(root, 'user')
  fs.mkdirSync(bundled); fs.mkdirSync(seed); fs.mkdirSync(user)
  for (const n of ['core', 'micro', 'macro', 'sources']) {
    fs.writeFileSync(path.join(bundled, n + '.json'), JSON.stringify(n === 'core' ? { meta: { generated: '2026-01-01', version: '1' }, companies: [], relations: [] } : {}))
  }
  const up = new Updater({ bundledDir: bundled, seedDir: seed, userRoot: user })
  assert.equal(up.resolveFile('core'), path.join(bundled, 'core.json'))
  assert.throws(() => up.resolveFile('../core'), /未知数据文件/)
  assert.throws(() => up.rollback('../../etc'), /没有可回滚|路径非法/)
  const bak = path.join(user, 'backups', '20260101000000')
  fs.mkdirSync(bak, { recursive: true })
  fs.writeFileSync(path.join(bak, 'manifest.json'), JSON.stringify({ kind: 'bundled' }))
  assert.throws(() => up.rollback('../20260101000000'), /没有可回滚|路径非法/)
  const r = up.rollback('20260101000000')
  assert.equal(r.restored.id, '20260101000000')
  assert.ok(!fs.existsSync(bak))
})

test('settings and update logs are written owner-readable only', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'im-set-'))
  const bundled = path.join(root, 'bundled')
  const seed = path.join(root, 'seed')
  const user = path.join(root, 'user')
  fs.mkdirSync(bundled); fs.mkdirSync(seed)
  const up = new Updater({ bundledDir: bundled, seedDir: seed, userRoot: user })
  up.setSettings({ autoCheck: 'off' })
  const dest = path.join(user, 'settings.json')
  assert.equal(fs.statSync(dest).mode & 0o777, 0o600)
  assert.ok(!fs.existsSync(dest + '.tmp'))
  assert.deepEqual(up.settings().autoCheck, 'off')
})

const http = require('http')
const { createClient, assertHttpUrl } = require('../updater/net')

test('updater HTTP client refuses file URLs and can fetch http', async () => {
  assert.equal(assertHttpUrl('https://api.example.com/v1'), 'https://api.example.com/v1')
  assert.throws(() => assertHttpUrl('file:///etc/passwd'), /http|格式/i)
  const client = createClient({ fetchImpl: globalThis.fetch, timeoutMs: 2000 })
  await assert.rejects(() => client.text('file:///etc/passwd'), /http|格式/i)
  const srv = http.createServer((req, res) => { res.end('{"ok":true}') }).listen(0)
  const port = srv.address().port
  const got = await client.text(`http://127.0.0.1:${port}/`)
  srv.close()
  assert.equal(got, '{"ok":true}')
})

test('user data directory is created owner-accessible only', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'im-root-'))
  const bundled = path.join(root, 'bundled')
  const seed = path.join(root, 'seed')
  const user = path.join(root, 'user-data')
  fs.mkdirSync(bundled); fs.mkdirSync(seed)
  new Updater({ bundledDir: bundled, seedDir: seed, userRoot: user })
  assert.equal(fs.statSync(user).mode & 0o777, 0o700)
})
