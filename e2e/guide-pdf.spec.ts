import { test, expect } from '@playwright/test'
import Stripe from 'stripe'
import handler from '../netlify/functions/guide-pdf.mts'

/**
 * Delivery rules of /api/guide-pdf, with Stripe's session lookup stubbed
 * (no network, no key): the PDF only goes to a paid session of this app.
 */
const sessions = Object.getPrototypeOf(new Stripe('sk_test_stub').checkout.sessions)
const realRetrieve = sessions.retrieve

const paidSession = {
  payment_status: 'paid',
  metadata: {
    app: 'fluid-guide', product: 'deepdive', couples: '1',
    for: 'solo', goal: 'relax', exp: 'new', barrier: 'time', pace: 'short'
  }
}

async function request(retrieve: () => Promise<unknown>): Promise<Response> {
  sessions.retrieve = retrieve
  const url = 'https://example.test/api/guide-pdf?session_id=cs_test_abcdefghij123456'
  return handler(new Request(url), {} as never)
}

test.beforeAll(() => {
  Object.assign(globalThis, { Netlify: { env: { get: () => 'sk_test_stub' } } })
})
test.afterAll(() => { sessions.retrieve = realRetrieve })

test('paid session gets the PDF', async () => {
  const response = await request(async () => paidSession)
  expect(response.status).toBe(200)
  expect(response.headers.get('Content-Type')).toBe('application/pdf')
})

test('unpaid or foreign sessions get nothing', async () => {
  const unpaid = await request(async () => ({ ...paidSession, payment_status: 'unpaid' }))
  expect(unpaid.status).toBe(402)
  const foreign = await request(async () => ({ ...paidSession, metadata: { app: 'other' } }))
  expect(foreign.status).toBe(404)
})

test('unknown session is final, a Stripe outage is retryable', async () => {
  const unknown = await request(async () => {
    throw new Stripe.errors.StripeInvalidRequestError({ type: 'invalid_request_error', code: 'resource_missing', message: 'No such session' })
  })
  expect(unknown.status).toBe(404)
  const outage = await request(async () => {
    throw new Stripe.errors.StripeConnectionError({ type: 'api_error', message: 'timeout' })
  })
  expect(outage.status).toBe(502)
})

test('a refunded purchase can no longer download; a failed refund check still delivers', async () => {
  const intents = Object.getPrototypeOf(new Stripe('sk_test_stub').paymentIntents)
  const realIntent = intents.retrieve
  const session = async () => ({ ...paidSession, payment_intent: 'pi_test' })
  try {
    intents.retrieve = async () => ({ latest_charge: { refunded: true } })
    expect((await request(session)).status).toBe(403)
    intents.retrieve = async () => ({ latest_charge: { refunded: false } })
    expect((await request(session)).status).toBe(200)
    intents.retrieve = async () => { throw new Error('no permission') }
    expect((await request(session)).status).toBe(200)
  } finally {
    intents.retrieve = realIntent
  }
})
