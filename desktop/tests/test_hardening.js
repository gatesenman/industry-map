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
