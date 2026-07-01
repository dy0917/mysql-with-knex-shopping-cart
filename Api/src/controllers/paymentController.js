"use strict";
const Stripe = require("stripe");
const {
  addPaymentToDB,
  createPaymentWithPaymentItems,
  getPaymentsByUserIdFromDB,
} = require("../services/paymentService");

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const addPayment = async ({ userId, products }) => {
  const payment = await createPaymentWithPaymentItems({ userId, products });
  return payment;
};

const createCheckoutSession = async ({
  userId,
  products,
  successUrl,
  cancelUrl,
}) => {
  if (!userId || !products?.length) {
    throw new Error("A userId and products are required to start checkout.");
  }

  if (!stripe) {
    throw new Error(
      "Stripe is not configured. Set STRIPE_SECRET_KEY in the API environment."
    );
  }

  const lineItems = products.map((product) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: product.title || product.name || "Shopping cart item",
      },
      unit_amount: Math.round(Number(product.price || 0) * 100),
    },
    quantity: 1,
  }));

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: lineItems,
    success_url:
      successUrl ||
      `${process.env.CLIENT_URL || "http://localhost:5173"}/orders?checkout=success`,
    cancel_url:
      cancelUrl || `${process.env.CLIENT_URL || "http://localhost:5173"}/cart`,
    metadata: {
      userId: userId.toString(),
      products: JSON.stringify(
        products.map((product) => ({
          id: product.id,
          title: product.title || product.name || "Shopping cart item",
          price: product.price,
        }))
      ),
    },
  });

      return { id: session.id, url: session.url };
};

const handleStripeWebhook = async (req, res) => {
  if (!stripe) {
    return res.status(500).send({ error: "Stripe is not configured." });
  }

  const signature = req.headers["stripe-signature"];
  if (!signature || !webhookSecret) {
    return res.status(400).send({ error: "Missing Stripe signature or webhook secret." });
  }

  try {
    const event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const userId = Number(session.metadata?.userId);
      const storedProducts = session.metadata?.products
        ? JSON.parse(session.metadata.products)
        : [];

      if (userId && storedProducts.length) {
        await createPaymentWithPaymentItems({
          userId,
          products: storedProducts,
        });
      }
    }

    return res.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook error:", error.message);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }
};

const getPyamentByUId = async (userId) => {
  return await getPaymentsByUserIdFromDB(userId);
};
module.exports = {
  addPayment,
  createCheckoutSession,
  handleStripeWebhook,
  getPyamentByUId,
};
