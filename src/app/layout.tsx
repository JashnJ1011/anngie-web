import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "ANNGIE – Authentic Taste, With Healthier Choice",
    template: "%s | ANNGIE",
  },
  description:
    "ANNGIE is a Meghalayan food brand crafting authentic fruit beverages, squashes, jams and pickles from local produce. Discover the taste of the Northeast.",
  keywords: [
    "ANNGIE",
    "Meghalaya food",
    "natural food",
    "fruit jam",
    "squash",
    "pickle",
    "Angie Shirhabs",
    "Northeast India food",
    "authentic Indian food",
  ],
  authors: [{ name: "Angieloreta C. Iawphniaw" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ANNGIE",
    title: "ANNGIE – Authentic Taste, With Healthier Choice",
    description:
      "Authentic fruit beverages, squashes, jams and pickles from the hills of Meghalaya.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <CartProvider>
          {children}
          <Toaster
            position="top-right"
            richColors
            toastOptions={{
              className: "font-sans",
              duration: 3000,
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
