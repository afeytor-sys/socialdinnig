import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover',
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { eventId, eventTitle, pricePerPerson, guests, hostStripeAccountId } = body

    if (!eventId || !pricePerPerson || !guests) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const subtotal = pricePerPerson * guests
    const serviceFee = Math.round(subtotal * 0.1 * 100) // 10% in cents
    const total = Math.round(subtotal * 100) + serviceFee

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: eventTitle,
              description: `${guests} ${guests === 1 ? 'Person' : 'Personen'} · Gemeinsam Essen`,
              images: [],
            },
            unit_amount: Math.round(pricePerPerson * 100),
          },
          quantity: guests,
        },
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: 'Servicegebühr',
              description: '10% Plattformgebühr',
            },
            unit_amount: serviceFee,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/buchung/erfolg?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/event/${eventId}`,
      metadata: {
        eventId,
        guests: guests.toString(),
      },
      // Split payment to host via Stripe Connect (if host has connected account)
      ...(hostStripeAccountId && {
        payment_intent_data: {
          application_fee_amount: serviceFee,
          transfer_data: {
            destination: hostStripeAccountId,
          },
        },
      }),
    })

    return NextResponse.json({ url: session.url, sessionId: session.id })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
