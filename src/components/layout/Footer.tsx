import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { BRAND_INFO, PRODUCT_CATEGORIES } from "@/lib/data/seed-data";
import WhatsAppLink from "@/components/shop/WhatsAppLink";

export default function Footer() {
  return <footer className="mt-auto" style={{ background: "var(--color-dark-text)", color: "rgba(255,255,255,.8)" }}>
    <div className="container-custom py-14">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div><Link href="/" className="inline-flex mb-5" aria-label="ANNGIE home"><Image src="/images/anngie-logo.png" alt="ANNGIE" width={160} height={58} className="h-12 w-auto object-contain" /></Link><p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,.72)" }}>{BRAND_INFO.tagline}</p><p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,.5)" }}>{BRAND_INFO.enterpriseName}<br />Established {BRAND_INFO.established}<br />{BRAND_INFO.location}</p></div>
        <div><h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Explore</h2><ul className="space-y-3 text-sm">{[{href:"/our-story",label:"Our Story"},{href:"/shop",label:"Product Catalogue"},{href:"/cart",label:"Cart"}].map(x=><li key={x.href}><Link href={x.href} className="hover:text-white" style={{color:"rgba(255,255,255,.65)"}}>{x.label}</Link></li>)}</ul></div>
        <div><h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Products</h2><ul className="space-y-3 text-sm">{PRODUCT_CATEGORIES.map(cat=><li key={cat.id}><Link href={`/shop?category=${encodeURIComponent(cat.slug)}`} className="hover:text-white" style={{color:"rgba(255,255,255,.65)"}}>{cat.name}</Link></li>)}</ul></div>
        <div><h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Contact ANNGIE</h2><ul className="space-y-4 text-sm">
          <li className="flex gap-3"><Phone className="w-4 h-4 mt-0.5" style={{color:"var(--color-brand-red)"}}/><a href={`tel:${BRAND_INFO.phone}`} style={{color:"rgba(255,255,255,.72)"}}>{BRAND_INFO.phone}</a></li>
          <li className="flex gap-3"><Mail className="w-4 h-4 mt-0.5" style={{color:"var(--color-brand-red)"}}/><a href={`mailto:${BRAND_INFO.email}`} style={{color:"rgba(255,255,255,.72)"}}>{BRAND_INFO.email}</a></li>
          <li className="flex gap-3"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{color:"var(--color-brand-red)"}}/><span style={{color:"rgba(255,255,255,.72)"}}>{BRAND_INFO.address}</span></li>
        </ul><WhatsAppLink className="btn-primary mt-5 text-sm" message="Hello ANNGIE, I have a question about your products.">Chat on WhatsApp</WhatsAppLink></div>
      </div>
    </div>
    <div className="border-t" style={{borderColor:"rgba(255,255,255,.08)"}}><div className="container-custom py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs" style={{color:"rgba(255,255,255,.45)"}}><p>© {new Date().getFullYear()} {BRAND_INFO.enterpriseName}. All rights reserved.</p><p>Meghalaya, India</p></div></div>
  </footer>;
}
