"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import CartWhatsAppOrder from "@/components/shop/CartWhatsAppOrder";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, subtotal, itemCount } = useCart();

  const deliveryCharge = 0;
  const total = subtotal;

  if (items.length === 0) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center" style={{ background: "var(--color-warm-cream)" }}>
        <div className="text-center px-4">
          <ShoppingBag className="w-20 h-20 mx-auto mb-6 opacity-20" style={{ color: "var(--color-dark-text)" }} />
          <h1 className="section-title mb-4">Your cart is empty</h1>
          <p className="mb-8" style={{ color: "var(--color-mid-text)" }}>
            Discover our authentic products and start shopping!
          </p>
          <Link href="/shop" className="btn-primary">
            Browse Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--color-warm-cream)" }}>
      <div className="container-custom py-10">
        <h1
          className="text-3xl md:text-4xl font-bold mb-8"
          style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}
        >
          Shopping Cart
          <span className="text-lg font-normal ml-3" style={{ color: "var(--color-mid-text)" }}>
            ({itemCount} item{itemCount !== 1 ? "s" : ""})
          </span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="card p-4 flex gap-4">
                {/* Image */}
                <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-50">
                  <Image
                    src={product.images[0] ?? "/images/placeholder-product.jpg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link href={`/shop/${product.slug}`}>
                    <h3
                      className="font-semibold mb-1 hover:text-red-600 transition-colors line-clamp-1"
                      style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}
                    >
                      {product.name}
                    </h3>
                  </Link>
                  {product.size && (
                    <p className="text-xs mb-2" style={{ color: "var(--color-light-text)" }}>
                      {product.size}
                    </p>
                  )}
                  <p className="font-bold text-sm" style={{ color: "var(--color-brand-red)" }}>
                    {formatPrice(product.price)}
                  </p>
                </div>

                {/* Qty + Remove */}
                <div className="flex flex-col items-end justify-between flex-shrink-0">
                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="qty-btn w-7 h-7"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-12 text-center font-semibold text-xs" style={{ color: "var(--color-dark-text)" }}>
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="qty-btn w-7 h-7"
                      aria-label="Increase"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <p className="text-sm font-bold" style={{ color: "var(--color-dark-text)" }}>
                      {formatPrice(product.price * quantity)}
                  </p>
                </div>
              </div>
            ))}

            {/* Clear cart */}
            <div className="text-right">
              <button
                onClick={clearCart}
                className="text-sm text-gray-400 hover:text-red-500 transition-colors underline"
              >
                Clear cart
              </button>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="font-bold text-xl mb-6" style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}>
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm" style={{ color: "var(--color-mid-text)" }}>
                  <span>Items subtotal ({itemCount} items)</span>
                  <span className="font-medium" style={{ color: "var(--color-dark-text)" }}>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between text-sm" style={{ color: "var(--color-mid-text)" }}>
                  <span>Shipping charges</span><span className="font-medium">Confirm with ANNGIE</span>
                </div>

                <div
                  className="border-t pt-3 flex justify-between font-bold text-lg"
                  style={{ borderColor: "var(--color-border)", color: "var(--color-dark-text)" }}
                >
                  <span>Amount due</span>
                  <span className="text-right" style={{ color: "var(--color-brand-red)" }}>{formatPrice(total)} <span className="block text-xs font-normal" style={{ color: "var(--color-mid-text)" }}>+ shipping charges</span></span>
                </div>
              </div>

              <CartWhatsAppOrder />
              <Link href="/shop" className="btn-secondary w-full text-center justify-center text-sm">
                Continue Shopping
              </Link>

              <p className="text-xs text-center mt-4" style={{ color: "var(--color-light-text)" }}>Availability, delivery and payment details are confirmed directly with ANNGIE.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
