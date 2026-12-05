"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATALOGUE_PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/data/seed-data";
import ProductCard from "@/components/shop/ProductCard";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    return CATALOGUE_PRODUCTS.filter((p) => {
      if (!p.isPublished) return false;
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.description ?? "").toLowerCase().includes(search.toLowerCase());
      const matchCat =
        selectedCategory === "all" || p.categoryId === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [search, selectedCategory]);

  return (
    <>
      {/* Page Hero */}
      <section className="pt-28 pb-12" style={{ background: "var(--color-dark-text)" }}>
        <div className="container-custom text-center text-white">
          <p className="section-label" style={{ color: "var(--color-leaf-green-light)" }}>
            Crafted in Meghalaya
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Our Products
          </h1>
          <p className="text-base opacity-70 max-w-xl mx-auto">
            Fruit beverages, squashes, jams, pickles and other products from the ANNGIE catalogue. Ask ANNGIE to confirm current availability and ordering details.
          </p>
        </div>
      </section>

      {/* Shop content */}
      <section className="section" style={{ background: "var(--color-warm-cream)" }}>
        <div className="container-custom">
          {/* Search + Filter bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-light-text)" }} />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input pl-10"
                id="product-search"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4" style={{ color: "var(--color-light-text)" }} />
                </button>
              )}
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="sm:hidden btn-secondary text-sm py-2.5 gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>

          <div className="flex gap-8">
            {/* Sidebar — categories */}
            <aside
              className={`
                ${sidebarOpen ? "block" : "hidden"} sm:block
                w-full sm:w-56 flex-shrink-0
              `}
            >
              <div className="card p-5 sticky top-24">
                <h3 className="font-semibold text-sm uppercase tracking-wide mb-4" style={{ color: "var(--color-dark-text)" }}>
                  Categories
                </h3>
                <ul className="space-y-1">
                  <li>
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === "all" ? "font-semibold" : ""}`}
                      style={{
                        background: selectedCategory === "all" ? "rgba(244,46,53,0.08)" : "transparent",
                        color: selectedCategory === "all" ? "var(--color-brand-red)" : "var(--color-mid-text)",
                      }}
                    >
                      All Products
                      <span className="ml-1 text-xs opacity-60">({CATALOGUE_PRODUCTS.filter(p => p.isPublished).length})</span>
                    </button>
                  </li>
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const count = CATALOGUE_PRODUCTS.filter(
                      (p) => p.isPublished && p.categoryId === cat.id
                    ).length;
                    return (
                      <li key={cat.id}>
                        <button
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === cat.id ? "font-semibold" : ""}`}
                          style={{
                            background: selectedCategory === cat.id ? "rgba(244,46,53,0.08)" : "transparent",
                            color: selectedCategory === cat.id ? "var(--color-brand-red)" : "var(--color-mid-text)",
                          }}
                        >
                          {cat.name}
                          <span className="ml-1 text-xs opacity-60">({count})</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Product grid */}
            <div className="flex-1 min-w-0">
              {/* Results count */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm" style={{ color: "var(--color-mid-text)" }}>
                  {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
                  {search && ` for "${search}"`}
                </p>
                {selectedCategory !== "all" && (
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className="text-xs font-medium flex items-center gap-1 transition-colors"
                    style={{ color: "var(--color-brand-red)" }}
                  >
                    <X className="w-3 h-3" /> Clear filter
                  </button>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-4xl mb-4">🫙</p>
                  <p className="font-semibold mb-2" style={{ color: "var(--color-dark-text)" }}>
                    No products found
                  </p>
                  <p className="text-sm" style={{ color: "var(--color-mid-text)" }}>
                    Try a different search or category
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
