"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCart } from "@/context/CartContext";
import { formatPrice, MIN_ORDER_AMOUNT } from "@/lib/utils";
import { toast } from "sonner";
import { Truck, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";

const checkoutSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid mobile number"),
  address: z.string().min(10, "Please enter your full address"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().length(6, "PIN code must be 6 digits"),
  notes: z.string().optional(),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const deliveryCharge = 0;
  const total = subtotal;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutForm) => {
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    if (subtotal < MIN_ORDER_AMOUNT) {
      toast.error(`The minimum order subtotal is ${formatPrice(MIN_ORDER_AMOUNT)}`);
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        channel: "WEBSITE",
        customerName: data.name,
        customerEmail: data.email,
        customerPhone: data.phone,
        deliveryAddress: `${data.address}, ${data.city}, ${data.state} - ${data.pincode}`,
        notes: data.notes,
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message ?? "Failed to place order");
      }

      const { order } = await res.json();
      clearCart();
      toast.success("Order placed successfully!");
      router.push(`/order-confirmation/${order.orderNumber}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center" style={{ background: "var(--color-warm-cream)" }}>
        <div className="text-center">
          <p className="mb-4" style={{ color: "var(--color-mid-text)" }}>Your cart is empty.</p>
          <Link href="/shop" className="btn-primary">Go Shopping</Link>
        </div>
      </div>
    );
  }

  if (subtotal < MIN_ORDER_AMOUNT) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center" style={{ background: "var(--color-warm-cream)" }}>
        <div className="card text-center p-8 mx-4 max-w-lg">
          <h1 className="section-title mb-3">Minimum order: {formatPrice(MIN_ORDER_AMOUNT)}</h1>
          <p className="mb-6" style={{ color: "var(--color-mid-text)" }}>Add {formatPrice(MIN_ORDER_AMOUNT - subtotal)} more to your cart to continue.</p>
          <Link href="/shop" className="btn-primary">Continue shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--color-warm-cream)" }}>
      <div className="container-custom py-10">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" className="text-sm flex items-center gap-1 transition-colors hover:text-red-600" style={{ color: "var(--color-mid-text)" }}>
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </Link>
          <h1
            className="text-2xl md:text-3xl font-bold"
            style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}
          >
            Checkout
          </h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Delivery details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card p-6">
                <h2
                  className="text-xl font-bold mb-6 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}
                >
                  <Truck className="w-5 h-5" style={{ color: "var(--color-brand-red)" }} />
                  Delivery Details
                </h2>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="label" htmlFor="checkout-name">Full Name *</label>
                    <input
                      id="checkout-name"
                      {...register("name")}
                      placeholder="Your full name"
                      className="input"
                    />
                    {errors.name && <p className="text-xs mt-1 text-red-500">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="label" htmlFor="checkout-phone">Mobile Number *</label>
                    <input
                      id="checkout-phone"
                      {...register("phone")}
                      placeholder="+91 00000 00000"
                      className="input"
                    />
                    {errors.phone && <p className="text-xs mt-1 text-red-500">{errors.phone.message}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="checkout-email">Email Address *</label>
                    <input
                      id="checkout-email"
                      type="email"
                      {...register("email")}
                      placeholder="you@example.com"
                      className="input"
                    />
                    {errors.email && <p className="text-xs mt-1 text-red-500">{errors.email.message}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="checkout-address">Delivery Address *</label>
                    <textarea
                      id="checkout-address"
                      {...register("address")}
                      placeholder="House / Flat no., Street, Area, Landmark"
                      rows={3}
                      className="input resize-none"
                    />
                    {errors.address && <p className="text-xs mt-1 text-red-500">{errors.address.message}</p>}
                  </div>

                  <div>
                    <label className="label" htmlFor="checkout-city">City *</label>
                    <input
                      id="checkout-city"
                      {...register("city")}
                      placeholder="City"
                      className="input"
                    />
                    {errors.city && <p className="text-xs mt-1 text-red-500">{errors.city.message}</p>}
                  </div>

                  <div>
                    <label className="label" htmlFor="checkout-state">State *</label>
                    <input
                      id="checkout-state"
                      {...register("state")}
                      placeholder="State"
                      className="input"
                    />
                    {errors.state && <p className="text-xs mt-1 text-red-500">{errors.state.message}</p>}
                  </div>

                  <div>
                    <label className="label" htmlFor="checkout-pincode">PIN Code *</label>
                    <input
                      id="checkout-pincode"
                      {...register("pincode")}
                      placeholder="6-digit PIN"
                      maxLength={6}
                      className="input"
                    />
                    {errors.pincode && <p className="text-xs mt-1 text-red-500">{errors.pincode.message}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="checkout-notes">Order Notes (optional)</label>
                    <textarea
                      id="checkout-notes"
                      {...register("notes")}
                      placeholder="Any special instructions for your order"
                      rows={2}
                      className="input resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment method */}
              <div className="card p-6">
                <h2
                  className="text-xl font-bold mb-4 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}
                >
                  <ShieldCheck className="w-5 h-5" style={{ color: "var(--color-leaf-green)" }} />
                  Payment Method
                </h2>
                <div
                  className="flex items-center gap-3 p-4 rounded-xl border-2"
                  style={{ borderColor: "var(--color-leaf-green)", background: "rgba(37,141,59,0.05)" }}
                >
                  <div
                    className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: "var(--color-leaf-green)" }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--color-leaf-green)" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "var(--color-dark-text)" }}>
                      Cash on Delivery (COD)
                    </p>
                    <p className="text-xs" style={{ color: "var(--color-mid-text)" }}>
                      Payment arrangements are confirmed directly with ANNGIE
                    </p>
                  </div>
                </div>
                <p className="text-xs mt-3" style={{ color: "var(--color-light-text)" }}>
                  Please confirm payment and delivery arrangements directly with ANNGIE.
                </p>
              </div>
            </div>

            {/* Order summary */}
            <div>
              <div className="card p-6 sticky top-24">
                <h2 className="font-bold text-xl mb-5" style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}>
                  Your Order
                </h2>

                {/* Items */}
                <div className="space-y-3 mb-5">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex gap-3 items-center">
                      <div className="relative w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50">
                        <Image
                          src={product.images[0] ?? "/images/placeholder-product.jpg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium line-clamp-1" style={{ color: "var(--color-dark-text)" }}>
                          {product.name}
                        </p>
                        <p className="text-xs" style={{ color: "var(--color-light-text)" }}>
                          Qty: {quantity}
                        </p>
                      </div>
                      <p className="text-sm font-bold flex-shrink-0" style={{ color: "var(--color-dark-text)" }}>
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2 mb-5" style={{ borderColor: "var(--color-border)" }}>
                  <div className="flex justify-between text-sm" style={{ color: "var(--color-mid-text)" }}>
                    <span>Subtotal</span>
                    <span style={{ color: "var(--color-dark-text)" }}>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm" style={{ color: "var(--color-mid-text)" }}>
                    <span>Delivery</span>
                    <span>Confirm with ANNGIE</span>
                  </div>
                  <div
                    className="flex justify-between font-bold text-base pt-2 border-t"
                    style={{ borderColor: "var(--color-border)", color: "var(--color-dark-text)" }}
                  >
                    <span>Items subtotal</span>
                    <span style={{ color: "var(--color-brand-red)" }}>{formatPrice(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center"
                  id="place-order-btn"
                >
                  {loading ? (
                    <span className="spinner" />
                  ) : (
                    "Place Order (COD)"
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
