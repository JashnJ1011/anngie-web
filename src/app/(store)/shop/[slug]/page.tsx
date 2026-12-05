import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Package } from "lucide-react";
import { CATALOGUE_PRODUCTS } from "@/lib/data/seed-data";
import AddToCartSection from "@/components/shop/AddToCartSection";
import ProductCard from "@/components/shop/ProductCard";
import { formatPrice } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATALOGUE_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = CATALOGUE_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description ?? `${product.name} by ANNGIE — authentic food from Meghalaya.`,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = CATALOGUE_PRODUCTS.find((p) => p.slug === slug);
  if (!product || !product.isPublished) notFound();

  const related = CATALOGUE_PRODUCTS.filter(
    (p) => p.id !== product.id && p.categoryId === product.categoryId && p.isPublished
  ).slice(0, 4);

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-24 pb-4" style={{ background: "var(--color-warm-cream-dark)" }}>
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm" style={{ color: "var(--color-mid-text)" }}>
            <Link href="/" className="hover:text-red-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-red-600 transition-colors">Shop</Link>
            <span>/</span>
            <span style={{ color: "var(--color-dark-text)" }}>{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <section className="section" style={{ background: "var(--color-warm-cream)" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Images */}
            <div>
              <div className="relative rounded-3xl overflow-hidden aspect-square mb-4 bg-white">
                <Image
                  src={product.images[0] ?? "/images/placeholder-product.jpg"}
                  alt={product.name}
                  fill
                  priority
                  className="object-contain p-6"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Product info */}
            <div className="sticky top-24">
              {/* Back link */}
              <Link
                href="/shop"
                className="inline-flex items-center gap-1 text-sm mb-6 transition-colors"
                style={{ color: "var(--color-mid-text)" }}
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Shop
              </Link>

              {/* Category */}
              {product.categoryName && (
                <span className="badge-green mb-3 inline-block">{product.categoryName}</span>
              )}

              {/* Name */}
              <h1
                className="text-3xl md:text-4xl font-bold mb-2"
                style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}
              >
                {product.name}
              </h1>

              {/* Size */}
              {product.size && (
                <p className="text-sm mb-4" style={{ color: "var(--color-mid-text)" }}>
                  Size: <strong>{product.size}</strong>
                </p>
              )}

              {/* Price */}
              <p
                className="text-4xl font-bold mb-6"
                style={{ color: "var(--color-brand-red)", fontFamily: "var(--font-serif)" }}
              >
                {formatPrice(product.price)}
              </p>

              {/* Availability */}
              <div className="flex items-center gap-2 mb-6">
                <Package className="w-4 h-4" style={{ color: product.stock === null || product.stock > 0 ? "var(--color-leaf-green)" : "var(--color-brand-red)" }} />
                <span className="text-sm font-medium" style={{ color: product.stock === 0 ? "var(--color-brand-red)" : "var(--color-leaf-green)" }}>
                  {product.stock === null ? "Ask ANNGIE to confirm current availability" : product.stock > 0 ? `In stock (${product.stock} available)` : "Currently unavailable"}
                </span>
              </div>

              {/* Add to Cart */}
              <AddToCartSection product={{
                id: product.id,
                name: product.name,
                slug: product.slug,
                price: product.price,
                size: product.size,
                images: product.images,
                stock: product.stock,
              }} />

              {/* Divider */}
              <div className="border-t my-8" style={{ borderColor: "var(--color-border)" }} />

              {/* Description */}
              {product.description && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-3" style={{ color: "var(--color-dark-text)" }}>Description</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-mid-text)" }}>
                    {product.description}
                  </p>
                </div>
              )}

              {/* Ingredients */}
              {product.ingredients && (
                <div>
                  <h3 className="font-semibold mb-3" style={{ color: "var(--color-dark-text)" }}>Ingredients</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-mid-text)" }}>
                    {product.ingredients}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section" style={{ background: "white" }}>
          <div className="container-custom">
            <h2 className="section-title mb-8">You might also like</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
