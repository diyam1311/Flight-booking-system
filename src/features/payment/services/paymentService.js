/**
 * MOCK BACKEND – DEMO ONLY.
 * One function = one backend call. When your real payment API is ready, replace the body of processPayment()
 * with fetch()/axios (suggested: POST /v1/payments) and keep the same return shape - the page does not change.
 *
 * The rule the page follows:
 *   status 'paid'   -> the money was RECEIVED: the booking is saved and "Booking Confirmed" opens.
 *   anything else   -> the money was NOT received: ONLY then the "Payment failed" popup opens and nothing is booked.
 *   (a failed request - no answer from the server - is treated as "not received" too)
 * BACKEND: if your payment gateway can also answer "pending" (the bank has not answered yet), keep the
 * "Processing your payment" popup open and ask again until the status is 'paid' or 'failed'.
 * Do NOT answer 'failed' for a payment that may still go through.
 * BACKEND: never send a raw card number from the browser. Use your gateway's token (Razorpay, Stripe ...) and send that.
 */

const PAYMENT_DELAY_MS = 3500 // fake waiting time of the bank
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Demo only: pay with this card number to see the "Payment failed" popup. Delete with the mock.
export const DEMO_FAILING_CARD = '4000 0000 0000 0002'

// payment = { amount: 6321, method: 'card' | 'emi' | 'netbanking' | 'upi', card?: { number, expiry, cvv, name } }
// -> { status: 'paid', transactionId }  or  { status: 'failed', message? }
//    message = what the user reads in the red box of the popup (optional, the popup has a default text)
export async function processPayment({ amount, method, card }) {
  await wait(PAYMENT_DELAY_MS)

  const isDemoFailure = method === 'card' && card?.number?.replace(/\s/g, '') === DEMO_FAILING_CARD.replace(/\s/g, '')
  if (isDemoFailure) {
    return { status: 'failed', message: 'Your bank declined this card. Please try another card or payment method.' }
  }
  return { status: 'paid', transactionId: `TXN${Date.now()}`, amount }
}
