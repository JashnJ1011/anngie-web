import { NextResponse } from "next/server";
import { z } from "zod";
import { CATALOGUE_PRODUCTS } from "@/lib/data/seed-data";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateOrderNumber, MIN_ORDER_AMOUNT } from "@/lib/utils";

const createOrderSchema = z.object({
  channel: z.enum(["WHATSAPP", "WEBSITE"]).default("WEBSITE"),
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.union([z.string().email(), z.literal("")]).optional().nullable(),
  customerPhone: z.string().trim().min(10).max(24),
  deliveryAddress: z.string().trim().min(10).max(600),
  notes: z.string().trim().max(1000).optional().nullable(),
  items: z.array(z.object({
    productId: z.string().min(1),
    quantity: z.number().int().positive().max(100),
  })).min(1).max(50),
});

export async function POST(request: Request) {
  try {
    const parsed = createOrderSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please check the customer details and selected items.", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.customerPhone.replace(/\D/g, "").length < 10) {
      return NextResponse.json({ message: "Please enter a valid mobile number." }, { status: 400 });
    }

    const orderItems = data.items.map((item) => {
      const product = CATALOGUE_PRODUCTS.find((candidate) => candidate.id === item.productId && candidate.isPublished);
      if (!product) return null;
      if (product.stock !== null && item.quantity > product.stock) return null;
      return {
        product_id: product.id,
        product_name: product.name,
        product_size: product.size ?? null,
        product_image: product.images[0] ?? null,
        quantity: item.quantity,
        unit_price: product.price,
        line_total: product.price * item.quantity,
      };
    });

    if (orderItems.some((item) => item === null)) {
      return NextResponse.json({ message: "A selected item is unavailable. Please refresh your cart." }, { status: 400 });
    }

    const validItems = orderItems.filter((item): item is NonNullable<typeof item> => item !== null);
    const subtotal = validItems.reduce((sum, item) => sum + item.line_total, 0);
    if (subtotal < MIN_ORDER_AMOUNT) {
      return NextResponse.json(
        { message: `The minimum order subtotal is ₹${MIN_ORDER_AMOUNT}.` },
        { status: 400 }
      );
    }

    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { message: "Order storage is not configured yet. Please contact ANNGIE to place this order." },
        { status: 503 }
      );
    }

    const orderNumber = generateOrderNumber();
    const orderRecord = {
      order_number: orderNumber,
      channel: data.channel,
      customer_name: data.customerName,
      customer_email: data.customerEmail || null,
      customer_phone: data.customerPhone,
      delivery_address: data.deliveryAddress,
      notes: data.notes || null,
      status: data.channel === "WHATSAPP" ? "AWAITING_WHATSAPP" : "PLACED",
      subtotal,
      shipping_charge: null,
      total: subtotal,
      payment_method: data.channel === "WHATSAPP" ? "WHATSAPP" : "COD",
      payment_status: "PENDING",
    };

    const supabase = createAdminClient();
    const { data: savedOrder, error } = await supabase.rpc("create_anngie_order", {
      p_order: orderRecord,
      p_items: validItems,
    });

    if (error) {
      console.error("Supabase order save failed:", error.message);
      return NextResponse.json({ message: "We couldn’t save your order. Please try again." }, { status: 503 });
    }

    return NextResponse.json({ order: savedOrder, success: true }, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ message: "We couldn’t save your order. Please try again." }, { status: 500 });
  }
}

// Order data includes customer contact details, so public listing is disabled.
export async function GET() {
  return NextResponse.json({ message: "Order listing is not available." }, { status: 405 });
}
