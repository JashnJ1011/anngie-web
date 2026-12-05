"use client";
import { useState } from "react";
import { ShoppingCart, Minus, Plus } from "lucide-react";
import { useCart, type CartProduct } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function AddToCartSection({ product }: { product: CartProduct }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const router = useRouter();
  const canAddToCart = product.stock === null || product.stock > 0;
  if (!canAddToCart) return <p className="text-sm font-medium" style={{ color: "var(--color-brand-red)" }}>Currently unavailable. Please contact ANNGIE for an update.</p>;
  const handleAdd = () => addItem(product, qty);
  const handleBuyNow = () => { addItem(product, qty); router.push("/cart"); };
  return <div className="space-y-4">
    <div className="flex items-center gap-4"><span className="text-sm font-medium">Quantity</span><div className="flex items-center gap-2"><button onClick={() => setQty(Math.max(1, qty - 1))} className="qty-btn" aria-label="Decrease quantity"><Minus className="w-3.5 h-3.5" /></button><span className="w-10 text-center font-semibold">{qty}</span><button onClick={() => setQty(product.stock === null ? qty + 1 : Math.min(product.stock, qty + 1))} className="qty-btn" aria-label="Increase quantity"><Plus className="w-3.5 h-3.5" /></button></div></div>
    <div className="flex flex-col sm:flex-row gap-3"><button onClick={handleAdd} className="btn-secondary flex-1 gap-2" id="add-to-cart-btn"><ShoppingCart className="w-4 h-4" />Add to Cart</button><button onClick={handleBuyNow} className="btn-primary flex-1" id="buy-now-btn">Buy Now</button></div>
  </div>;
}
