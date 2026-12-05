import { CheckCircle, ArrowRight, Package } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Order Confirmed" };

interface Props {
  params: Promise<{ orderNumber: string }>;
}

export default async function OrderConfirmationPage({ params }: Props) {
  const { orderNumber } = await params;

  return (
    <div
      className="pt-28 min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--color-warm-cream)" }}
    >
      <div className="max-w-md w-full text-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-in"
          style={{ background: "rgba(37,141,59,0.1)" }}
        >
          <CheckCircle className="w-10 h-10" style={{ color: "var(--color-leaf-green)" }} />
        </div>

        <h1
          className="text-3xl font-bold mb-3"
          style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}
        >
          Order Placed!
        </h1>

        <p className="mb-2" style={{ color: "var(--color-mid-text)" }}>
          Thank you for your order. We&apos;ve received it and will confirm it shortly.
        </p>

        <div className="card p-5 my-6 text-left">
          <div className="flex items-center gap-3 mb-3">
            <Package className="w-5 h-5" style={{ color: "var(--color-brand-red)" }} />
            <span className="font-semibold" style={{ color: "var(--color-dark-text)" }}>
              Order Number
            </span>
          </div>
          <p
            className="text-2xl font-bold tracking-wide"
            style={{ fontFamily: "var(--font-serif)", color: "var(--color-brand-red)" }}
          >
            #{orderNumber}
          </p>
          <p className="text-xs mt-2" style={{ color: "var(--color-mid-text)" }}>
            Save this number to track your order status.
          </p>
        </div>

        <div className="card p-5 mb-6 text-left">
          <h3 className="font-semibold mb-3" style={{ color: "var(--color-dark-text)" }}>What happens next?</h3>
          <ol className="space-y-2 text-sm" style={{ color: "var(--color-mid-text)" }}>
            <li className="flex gap-2">
              <span className="font-bold" style={{ color: "var(--color-brand-red)" }}>1.</span>
              We confirm your order and prepare it.
            </li>
            <li className="flex gap-2">
              <span className="font-bold" style={{ color: "var(--color-brand-red)" }}>2.</span>
              Your package is dispatched and shipped.
            </li>
            <li className="flex gap-2">
              <span className="font-bold" style={{ color: "var(--color-brand-red)" }}>3.</span>
              You pay when it arrives — Cash on Delivery.
            </li>
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/shop" className="btn-secondary flex-1 justify-center text-sm">
            Continue Shopping
          </Link>
          <Link href="/shop" className="btn-primary flex-1 justify-center text-sm gap-2">
            Browse More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
