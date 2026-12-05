"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Eye } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import WhatsAppLink from "@/components/shop/WhatsAppLink";

interface ProductCardProps {
  product: {
    id: string; name: string; slug: string; price: number; size?: string;
    images: string[]; stock: number | null; categoryName?: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, isInCart } = useCart();
  const inCart = isInCart(product.id);
  const canAddToCart = product.stock === null || product.stock > 0;
  const unavailable = product.stock === 0;
  const message = `Hello ANNGIE, I am interested in ${product.name}${product.size ? ` (${product.size})` : ""}. Please confirm current availability and how I can order.`;

  return (
    <article className="product-card group">
      <div className="relative overflow-hidden aspect-square bg-white">
        <Link href={`/shop/${product.slug}`} aria-label={`View ${product.name}`}>
          <Image src={product.images[0] ?? "/images/placeholder-product.jpg"} alt={`${product.name} product packaging`} fill className="object-contain p-4 product-card-img" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
        </Link>
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "rgba(36,37,31,.12)" }}>
          <Link href={`/shop/${product.slug}`} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg" aria-label="View product"><Eye className="w-4 h-4" style={{ color: "var(--color-dark-text)" }} /></Link>
          {canAddToCart && <button onClick={() => addItem({ id: product.id, name: product.name, slug: product.slug, price: product.price, size: product.size, images: product.images, stock: product.stock })} className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg" style={{ background: "var(--color-brand-red)" }} aria-label="Add to cart"><ShoppingCart className="w-4 h-4 text-white" /></button>}
        </div>
        {product.categoryName && <div className="absolute top-3 left-3"><span className="badge-green text-xs">{product.categoryName}</span></div>}
        {product.stock === null && <span className="absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] bg-white/90" style={{ color: "var(--color-mid-text)" }}>Check availability</span>}
        {unavailable && <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(255,255,255,.72)" }}><span className="badge-red font-semibold">Unavailable</span></div>}
        {inCart && canAddToCart && <div className="absolute bottom-3 right-3"><span className="badge-red text-xs">In Cart</span></div>}
      </div>
      <div className="p-4">
        <Link href={`/shop/${product.slug}`}><h3 className="font-semibold mb-1 hover:text-red-600 transition-colors line-clamp-2" style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}>{product.name}</h3></Link>
        {product.size && <p className="text-xs mb-3" style={{ color: "var(--color-light-text)" }}>{product.size}</p>}
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold" style={{ color: "var(--color-brand-red)", fontFamily: "var(--font-serif)" }}>{formatPrice(product.price)}</span>
          {unavailable ? <span className="text-xs text-gray-400">Unavailable</span> : canAddToCart ? <button onClick={() => addItem({ id: product.id, name: product.name, slug: product.slug, price: product.price, size: product.size, images: product.images, stock: product.stock })} className="text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style={{ background: inCart ? "var(--color-leaf-green)" : "var(--color-brand-red)" }}>{inCart ? "Add More" : "Add to Cart"}</button> : <WhatsAppLink className="text-xs font-semibold px-3 py-2 rounded-lg text-white inline-flex items-center gap-1" message={message}>Ask to order</WhatsAppLink>}
        </div>
      </div>
    </article>
  );
}
