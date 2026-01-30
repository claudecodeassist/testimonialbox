import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin") || "http://localhost:3000";

    // Create or get product
    const products = await stripe.products.list({ limit: 10, active: true });
    let product = products.data.find((p) => p.name === "TestimonialBox Pro");

    if (!product) {
      product = await stripe.products.create({
        name: "TestimonialBox Pro",
        description: "Unlimited testimonials, no badge, custom branding",
      });
    }

    // Create or get price
    const prices = await stripe.prices.list({
      product: product.id,
      active: true,
      limit: 1,
    });

    let price = prices.data[0];

    if (!price) {
      price = await stripe.prices.create({
        product: product.id,
        unit_amount: 1200, // $12.00
        currency: "usd",
        recurring: { interval: "month" },
      });
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: price.id,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${origin}?success=true`,
      cancel_url: `${origin}?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
