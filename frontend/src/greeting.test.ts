import test from 'node:test'
import assert from 'node:assert/strict'
import { DEMO_BANNER, formatGreeting, sanitizeTag } from './greeting.ts'

test('DEMO_BANNER is non-empty', () => {
  assert.ok(DEMO_BANNER.trim().length > 0, 'DEMO_BANNER must not be empty')
})

test('formatGreeting handles string and options inputs', () => {
  assert.match(formatGreeting('  Alice  '), /Welcome, Alice!/)
  assert.match(formatGreeting(''), /Welcome, Explorer!/)
  assert.match(formatGreeting({ name: 'Bob', role: 'Maintainer' }), /Welcome, Bob \(Maintainer\)!/)
})

test('sanitizeTag normalizes whitespace and symbols', () => {
  assert.equal(sanitizeTag('  Demo / Backend  '), 'demo-backend')
  assert.equal(sanitizeTag('CNB_CI_v2'), 'cnb_ci_v2')
  assert.equal(sanitizeTag('   '), '')
})
