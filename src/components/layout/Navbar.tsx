"use client";

import Link from "next/link";
import Image from "next/image";
import WhatsAppLink from "@/components/shop/WhatsAppLink";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, UserRound } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/shop", label: "Shop" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled || menuOpen || !isHome
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group" aria-label="ANNGIE home">
            <Image src="/images/anngie-logo.png" alt="ANNGIE" width={155} height={57} priority className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link",
                  pathname === link.href && "active",
                  scrolled || !isHome
                    ? "text-dark-text"
                    : "text-white hover:text-white"
                )}
                style={{
                  color:
                    scrolled || !isHome
                      ? pathname === link.href
                        ? "var(--color-brand-red)"
                        : "var(--color-dark-text)"
                      : "white",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/account/login"
              className="flex items-center justify-center w-10 h-10 rounded-full transition-all hover:bg-black/10"
              aria-label="Customer account"
              title="Customer account"
            >
              <UserRound className="w-5 h-5" style={{ color: scrolled || !isHome || menuOpen ? "var(--color-dark-text)" : "white" }} />
            </Link>
            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center justify-center w-10 h-10 rounded-full transition-all hover:bg-black/10"
              aria-label="Shopping cart"
            >
              <ShoppingCart
                className="w-5 h-5"
                style={{
                  color: scrolled || !isHome || menuOpen
                    ? "var(--color-dark-text)"
                    : "white",
                }}
              />
              {itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold animate-scale-in"
                  style={{ background: "var(--color-brand-red)" }}
                >
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full transition-all hover:bg-black/10"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <X
                  className="w-5 h-5"
                  style={{ color: "var(--color-dark-text)" }}
                />
              ) : (
                <Menu
                  className="w-5 h-5"
                  style={{
                    color: scrolled || !isHome ? "var(--color-dark-text)" : "white",
                  }}
                />
              )}
            </button>

            {/* Desktop CTA */}
            <WhatsAppLink className="hidden md:inline-flex btn-primary text-sm py-2 px-5" message="Hello ANNGIE, I found your website and would like to see your product catalogue.">Shop Now</WhatsAppLink>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t animate-fade-in" style={{ borderColor: "var(--color-border)" }}>
            <div className="py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "bg-red-50 text-red-600"
                      : "hover:bg-gray-50"
                  )}
                  style={{
                    color: pathname === link.href ? "var(--color-brand-red)" : "var(--color-dark-text)",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/account/login"
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-gray-50"
                style={{ color: "var(--color-dark-text)" }}
              >
                Customer Login
              </Link>
              <div className="px-4 pt-2">
                <WhatsAppLink className="btn-primary w-full text-sm py-2.5" message="Hello ANNGIE, I found your website and would like to see your product catalogue.">Shop Now</WhatsAppLink>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
