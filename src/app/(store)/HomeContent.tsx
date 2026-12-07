import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, MapPin, Heart } from "lucide-react";
import { BRAND_INFO, CATALOGUE_PRODUCTS } from "@/lib/data/seed-data";
import ProductCard from "@/components/shop/ProductCard";
import WhatsAppLink from "@/components/shop/WhatsAppLink";

export default function HomePage() {
  const featured = CATALOGUE_PRODUCTS.filter((product) => product.isFeatured).slice(0, 4);
  return (
    <>
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden">
        <Image src="/images/hero.jpg" alt="Mulberries featured in the ANNGIE catalogue" fill preload className="object-cover" sizes="100vw" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(36,37,31,.78), rgba(36,37,31,.35) 70%, rgba(37,141,59,.32))" }} />
        <div className="relative z-10 container-custom text-center text-white py-28">
          <p className="section-label" style={{ color: "var(--color-leaf-green-light)" }}>Angie Shirhabs · Meghalaya, India</p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight" style={{ fontFamily: "var(--font-serif)" }}>
            Authentic Taste,<br /><span style={{ color: "var(--color-brand-red-light)" }}>With Healthier Choice.</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-9 leading-relaxed" style={{ color: "rgba(255,255,255,.88)" }}>
            Fruit beverages, squashes, jams, pickles and more — celebrating Meghalaya&apos;s local produce, indigenous ingredients and food traditions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/our-story" className="btn-secondary border-white text-white hover:bg-white hover:text-dark-text text-base px-8 py-3.5">Discover Our Story <ArrowRight className="w-4 h-4" /></Link>
            <WhatsAppLink className="btn-primary text-base px-8 py-3.5 gap-2" message="Hello ANNGIE, I found your website and would like to see your product catalogue.">Shop Now</WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-warm-cream)" }}>
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-label">Our Story</p>
            <h2 className="section-title">Locally rooted.<br /><span style={{ color: "var(--color-leaf-green)" }}>Naturally inspired.</span></h2>
            <div className="divider" />
            <p className="text-base leading-relaxed mb-5" style={{ color: "var(--color-mid-text)" }}>
              Founded in 2022 by Angieloreta C. Iawphniaw, Angie Shirhabs is a rural Meghalaya food-processing enterprise. It transforms locally available seasonal fruits — including pineapple, mulberry, peach and plum — into jams, squashes and ready-to-serve beverages.
            </p>
            <p className="text-base leading-relaxed mb-7" style={{ color: "var(--color-mid-text)" }}>
              From Mawpon (H), around 80 kilometres from Shillong, the founder manages distribution and market engagement, serving Shillong and surrounding urban markets.
            </p>
            <Link href="/our-story" className="inline-flex items-center gap-2 font-semibold" style={{ color: "var(--color-brand-red)" }}>Read the full story <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="relative max-w-xl mx-auto w-full">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-white">
                <Image src="/images/rural-women.jpg" alt="Women in a rural Meghalaya farming community" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
              <div className="grid grid-rows-2 gap-3">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/2.4] bg-white">
                  <Image src="/images/khasi-culture.jpg" alt="A child in Khasi traditional attire at a cultural gathering" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                </div>
                <div className="relative rounded-3xl overflow-hidden aspect-[4/2.4] bg-white">
                  <Image src="/images/khasi-women-extra.jpg" alt="A woman holding pineapples in a rural field" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 glass-card p-4 rounded-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--color-leaf-green)" }}>Established</p>
              <p className="text-3xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}>2022</p>
              <p className="text-xs" style={{ color: "var(--color-mid-text)" }}>Meghalaya, India</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-warm-cream-dark)" }}>
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="section-label">From Meghalaya</p>
            <h2 className="section-title">Local ingredients, close to their roots</h2>
            <div className="divider mx-auto" />
            <p className="text-base leading-relaxed" style={{ color: "var(--color-mid-text)" }}>Every purchase helps support women in rural Meghalaya, strengthening local livelihoods and celebrating the food traditions and knowledge they carry forward.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { src: "/images/pineapple-vendor.jpg", alt: "Pineapple seller at a roadside stall on the Guwahati–Shillong Highway", label: "Pineapple" },
              { src: "/images/mulberry.jpg", alt: "Fresh mulberries gathered in hands", label: "Mulberry" },
              { src: "/images/bamboo-shoot.jpg", alt: "Fresh bamboo shoots", label: "Bamboo shoot" },
            ].map((item) => <figure key={item.label} className="rounded-3xl overflow-hidden bg-white shadow-sm">
              <div className="relative aspect-[4/3]"><Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" /></div>
              <figcaption className="p-4 font-semibold" style={{ color: "var(--color-dark-text)" }}>{item.label}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>
            <section className="section" style={{ background: "var(--color-warm-cream)" }}>
        <div className="container-custom max-w-3xl text-center">
          <p className="section-label">Who are you supporting?</p>
          <h2 className="section-title">Rural women and Khasi heritage</h2>
          <div className="divider mx-auto" />
          <p className="text-base leading-relaxed" style={{ color: "var(--color-mid-text)" }}>
            When you choose ANNGIE, you support a rural women-led enterprise in Meghalaya. Your purchase helps strengthen local women&apos;s livelihoods and celebrates Khasi culture, food traditions, and knowledge rooted in the Khasi Hills.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-dark-text)" }}>
        <div className="container-custom">
          <div className="text-center mb-12"><p className="section-label" style={{ color: "var(--color-leaf-green-light)" }}>Our Approach</p><h2 className="section-title text-white">A taste of place and tradition</h2><div className="divider mx-auto" /></div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Leaf, title: "Seasonal fruit", desc: "The enterprise works with locally available seasonal fruits such as pineapple, mulberry, peach and plum." },
              { icon: Heart, title: "Local food culture", desc: "ANNGIE celebrates indigenous ingredients, authentic flavours and Meghalaya's traditional food culture." },
              { icon: MapPin, title: "Made in Meghalaya", desc: "A rural food-processing enterprise distributing directly to Shillong and surrounding urban markets." },
            ].map((item) => <article key={item.title} className="card p-6" style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.12)" }}>
              <item.icon className="w-7 h-7 mb-5" style={{ color: "var(--color-leaf-green-light)" }} />
              <h3 className="font-bold text-white mb-3" style={{ fontFamily: "var(--font-serif)" }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,.7)" }}>{item.desc}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-warm-cream)" }}>
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div><p className="section-label">From the catalogue</p><h2 className="section-title">Explore ANNGIE</h2><div className="divider" /></div>
            <WhatsAppLink className="btn-primary" message="Hello ANNGIE, please share current product availability and ordering details.">Ask about products</WhatsAppLink>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
          <p className="text-xs mt-7" style={{ color: "var(--color-light-text)" }}>Availability and delivery are confirmed directly with ANNGIE.</p>
        </div>
      </section>

      <section className="section text-center" style={{ background: "var(--color-brand-red)" }}>
        <div className="container-custom text-white">
          <Leaf className="w-10 h-10 mx-auto mb-5 opacity-90" />
          <p className="section-label" style={{ color: "rgba(255,255,255,.8)" }}>Our Vision</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-5 max-w-3xl mx-auto" style={{ fontFamily: "var(--font-serif)" }}>Meghalaya&apos;s distinctive flavours, shared more widely.</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">To bring the distinctive flavours of Meghalaya to wider markets while celebrating indigenous ingredients and local food traditions.</p>
          <WhatsAppLink className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold" message="Hello ANNGIE, I would like to know how to order.">Shop Now</WhatsAppLink>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-warm-cream-dark)" }}>
        <div className="container-custom text-center">
          <p className="section-label">Get in Touch</p><h2 className="section-title">Talk with ANNGIE</h2><div className="divider mx-auto" />
          <p className="section-subtitle mx-auto mb-8">Ask about products, current availability and delivery.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`tel:${BRAND_INFO.phone}`} className="btn-secondary text-sm">{BRAND_INFO.phone}</a>
            <a href={`mailto:${BRAND_INFO.email}`} className="btn-primary text-sm">{BRAND_INFO.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
