'use strict'
const path = require('path')

function safeJoin(root, rel) {
  const base = path.resolve(root)
  const dest = path.resolve(base, String(rel || '').replace(/^[/\\]+/, ''))
  if (dest !== base && !dest.startsWith(base + path.sep)) return null
  return dest
}

function safeAppFile(root, urlPath) {
  let p = String(urlPath || '')
  try { p = decodeURIComponent(p) } catch { return null }
  if (p.includes('\0')) return null
  if (p === '/' || !p) p = '/index.html'
  return safeJoin(root, p)
}

module.exports = { safeJoin, safeAppFile }
