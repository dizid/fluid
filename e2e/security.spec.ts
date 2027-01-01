import { readdirSync, readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import checkout from '../netlify/functions/guide-checkout.mts'

/** Server-side rules of the paid guide (T-1202). No network, no Stripe key. */

const functionsDir = new URL('../netlify/functions/', import.meta.url)

test.beforeAll(() => {
  Object.assign(globalThis, { Netlify: { env: { get: () => 'sk_test_stub' } } })
})

test('at most 2 rate limit rules, or Netlify enforces none', () => {
  const limited = readdirSync(functionsDir).filter(file =>
    /^\s*rateLimit:/m.test(readFileSync(new URL(file, functionsDir), 'utf8')))
  expect(limited.sort()).toEqual(['guide-checkout.mts', 'guide-pdf.mts'])
})

test('checkout rejects junk before it reaches Stripe', async () => {
  const answers = { for: 'solo', goal: 'relax', exp: 'new', barrier: 'time', pace: 'short' }
  const bodies = [
    'null', '5', 'not json', '{}',
    JSON.stringify({ product: '__proto__', answers, withdrawalWaiver: true }),
    JSON.stringify({ product: 'guide', answers: { ...answers, goal: 'toString' }, withdrawalWaiver: true }),
    JSON.stringify({ product: 'guide', answers })
  ]
  for (const body of bodies) {
    const request = new Request('https://example.test/api/guide-checkout', { method: 'POST', body })
    expect((await checkout(request, {} as never)).status, body).toBe(400)
  }
})
