"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatPrice, MIN_ORDER_AMOUNT } from "@/lib/utils";
import { getWhatsAppHref } from "@/components/shop/WhatsAppLink";
import { useCart } from "@/context/CartContext";

const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function CartWhatsAppOrder() {
  const { items, subtotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedOrderNumber, setSavedOrderNumber] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!supabaseConfigured) return;
    const supabase = createClient();
    void supabase.auth.getUser().then(({ data }) => {
      const profile = data.user?.user_metadata;
      setEmail((current) => current || data.user?.email || "");
      if (!profile) return;
      setName((current) => current || profile.full_name || "");
      setPhone((current) => current || profile.phone || "");
      setAddress((current) => current || profile.address || "");
    });
  }, []);

  const validCustomerDetails =
    name.trim().length >= 2 && phone.replace(/\D/g, "").length >= 10 && address.trim().length >= 10;
  const belowMinimum = subtotal < MIN_ORDER_AMOUNT;
  const createStructuredMessage = (orderNumber: string) => [
    "Hello ANNGIE, I would like to place an order.",
    "",
    "CUSTOMER DETAILS",
    `Name: ${name.trim()}`,
    `Mobile number: ${phone.trim()}`,
    ...(email.trim() ? [`Email: ${email.trim()}`] : []),
    `Delivery address: ${address.trim()}`,
    "",
    ...(orderNumber ? [`Order reference: ${orderNumber}`, ""] : []),
    "ORDER ITEMS",
    ...items.map(({ product, quantity }) => `• ${quantity} × ${product.name}${product.size ? ` (${product.size})` : ""} — ${formatPrice(product.price * quantity)}`),
    "",
    `Items subtotal: ${formatPrice(subtotal)}`,
    "Shipping charges: To be confirmed by ANNGIE",
    "Please confirm availability and the final payable amount.",
  ].join("\n");

  const saveOrder = async () => {
    if (!validCustomerDetails || belowMinimum || saving) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: "WHATSAPP",
          customerName: name.trim(),
          customerEmail: email.trim() || undefined,
          customerPhone: phone.trim(),
          deliveryAddress: address.trim(),
          items: items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "We couldn’t save your order.");
      setSavedOrderNumber(result.order.orderNumber);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn’t save your order. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (belowMinimum) {
    return (
      <div role="status" className="rounded-xl p-4 mb-3 text-center" style={{ background: "rgba(244,46,53,0.07)" }}>
        <p className="font-semibold text-sm" style={{ color: "var(--color-brand-red)" }}>Minimum cart value: {formatPrice(MIN_ORDER_AMOUNT)}</p>
        <p className="text-xs mt-1" style={{ color: "var(--color-mid-text)" }}>Add {formatPrice(MIN_ORDER_AMOUNT - subtotal)} more to continue to WhatsApp.</p>
      </div>
    );
  }

  return (
    <div className="card p-5 mb-3">
      <h3 className="font-semibold mb-1" style={{ color: "var(--color-dark-text)" }}>Delivery details for WhatsApp</h3>
      <p className="text-xs mb-4" style={{ color: "var(--color-mid-text)" }}>Save your order on the website first, then send its details to ANNGIE on WhatsApp.</p>
      <div className="space-y-3 mb-4">
        <label className="label block" htmlFor="wa-customer-name">Full name
          <input id="wa-customer-name" className="input mt-1" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required minLength={2} placeholder="Your full name" />
        </label>
        <label className="label block" htmlFor="wa-customer-phone">Mobile number
          <input id="wa-customer-phone" className="input mt-1" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required placeholder="Your mobile number" />
        </label>
        <label className="label block" htmlFor="wa-customer-address">Delivery address
          <textarea id="wa-customer-address" className="input mt-1 resize-none" autoComplete="street-address" rows={3} value={address} onChange={(event) => setAddress(event.target.value)} required minLength={10} placeholder="House, street, area, city and PIN code" />
        </label>
      </div>
      {error && <p role="alert" className="text-sm mb-3" style={{ color: "var(--color-brand-red)" }}>{error}</p>}
      {savedOrderNumber ? (
        <>
          <p role="status" className="text-sm mb-3" style={{ color: "var(--color-leaf-green)" }}>Order request saved as <strong>#{savedOrderNumber}</strong>. Send it to ANNGIE to confirm.</p>
          <a href={getWhatsAppHref(createStructuredMessage(savedOrderNumber))} onClick={clearCart} target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center justify-center">
            Send order on WhatsApp <ArrowRight className="w-4 h-4" />
          </a>
        </>
      ) : (
        <button type="button" onClick={saveOrder} disabled={!validCustomerDetails || saving} className="btn-primary w-full text-center justify-center disabled:opacity-50 disabled:cursor-not-allowed">
          {saving ? "Saving order…" : validCustomerDetails ? "Save order & continue" : "Enter your name, mobile number and address"}
        </button>
      )}
    </div>
  );
}
