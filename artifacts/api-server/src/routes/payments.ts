import { Router } from "express";
import crypto from "crypto";
import { CreatePaymentOrderBody, VerifyPaymentBody } from "@workspace/api-zod";

const router = Router();

// Simple in-memory order store (replace with DB in production)
const pendingOrders = new Map<string, { amount: number; currency: string; createdAt: number }>();

// POST /api/payments/create-order
router.post("/create-order", async (req, res) => {
  try {
    const body = CreatePaymentOrderBody.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid payment data" });
    }

    const { amount, currency } = body.data;

    // Validate amount (₹99 fixed price)
    if (amount !== 99) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    // Generate a secure order ID
    const orderId = `WN_${Date.now()}_${crypto.randomBytes(8).toString("hex")}`;

    // Store the order temporarily (5 minute TTL)
    pendingOrders.set(orderId, { amount, currency, createdAt: Date.now() });

    // Clean up old orders
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    for (const [key, val] of pendingOrders.entries()) {
      if (val.createdAt < fiveMinutesAgo) pendingOrders.delete(key);
    }

    // If Razorpay keys exist, use real Razorpay (otherwise demo mode)
    const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    if (razorpayKeyId && razorpayKeySecret) {
      try {
        const auth = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString("base64");
        const razorpayRes = await fetch("https://api.razorpay.com/v1/orders", {
          method: "POST",
          headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: amount * 100, // paise
            currency: currency ?? "INR",
            receipt: orderId,
          }),
        });
        if (razorpayRes.ok) {
          const order = await razorpayRes.json() as { id: string };
          return res.json({
            orderId: order.id,
            amount,
            currency: currency ?? "INR",
            clientSecret: null,
            keyId: razorpayKeyId,
          });
        }
      } catch (e) {
        req.log.warn({ e }, "Razorpay API failed, using demo mode");
      }
    }

    // Demo mode — return a mock order
    return res.json({
      orderId,
      amount,
      currency: currency ?? "INR",
      clientSecret: null,
    });
  } catch (err) {
    req.log.error({ err }, "Error creating payment order");
    return res.status(500).json({ error: "Payment service unavailable" });
  }
});

// POST /api/payments/verify
router.post("/verify", async (req, res) => {
  try {
    const body = VerifyPaymentBody.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid payment verification data" });
    }

    const { paymentId, orderId, signature } = body.data;

    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    // If Razorpay signature verification is possible
    if (signature && razorpayKeySecret) {
      const expectedSignature = crypto
        .createHmac("sha256", razorpayKeySecret)
        .update(`${orderId}|${paymentId}`)
        .digest("hex");

      if (signature !== expectedSignature) {
        return res.status(400).json({ success: false, message: "Payment verification failed" });
      }
    }

    // Check orderId format (demo mode or real Razorpay)
    const isDemo = orderId.startsWith("WN_");
    if (!isDemo && !orderId.startsWith("order_")) {
      return res.status(400).json({ success: false, message: "Invalid order" });
    }

    // Clean up pending order
    pendingOrders.delete(orderId);

    return res.json({ success: true, message: "Payment verified successfully" });
  } catch (err) {
    req.log.error({ err }, "Error verifying payment");
    return res.status(500).json({ error: "Payment verification failed" });
  }
});

export default router;
