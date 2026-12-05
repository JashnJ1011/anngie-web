import Image from "next/image";
import type { Metadata } from "next";
import { Leaf, MapPin, Sprout } from "lucide-react";
import { BRAND_INFO } from "@/lib/data/seed-data";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Meet Angie Shirhabs, founded in Meghalaya by Angieloreta C. Iawphniaw, and explore the land, seasonal fruit and Khasi culture that shape its story.",
};

export default function OurStoryPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: "var(--color-dark-text)" }}>
        <div className="absolute inset-0 opacity-25"><Image src="/images/hero.jpg" alt="Mulberries featured in the ANNGIE catalogue" fill className="object-cover" sizes="100vw" /></div>
        <div className="relative z-10 container-custom text-center text-white">
          <p className="section-label" style={{ color: "var(--color-leaf-green-light)" }}>Angie Shirhabs · Established 2022</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5" style={{ fontFamily: "var(--font-serif)" }}>Our Story</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-85">Locally rooted. Naturally inspired. Made to be shared.</p>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-warm-cream)" }}>
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ background: "rgba(244,46,53,.1)" }}><Leaf className="w-7 h-7" style={{ color: "var(--color-brand-red)" }} /></div>
            <p className="section-label">The enterprise</p><h2 className="section-title">A Meghalaya food story</h2><div className="divider" />
            <p className="text-base leading-relaxed mb-5" style={{ color: "var(--color-mid-text)" }}>Angie Shirhabs is a rural food-processing enterprise founded in 2022 by Angieloreta C. Iawphniaw. From Mawpon (H), in Mawshynrut Block of West Khasi Hills District, the enterprise is rooted in the landscapes and communities of Meghalaya.</p>
            <p className="text-base leading-relaxed mb-5" style={{ color: "var(--color-mid-text)" }}>ANNGIE makes fruit jams, squashes and ready-to-serve beverages with locally available seasonal fruits such as pineapple, mulberry, peach and plum. Working with seasonal produce brings the flavours of the region into products made to be shared.</p>
            <p className="text-base leading-relaxed" style={{ color: "var(--color-mid-text)" }}>The founder leads the enterprise&apos;s distribution and market engagement, carrying its products from Mawpon to Shillong and nearby urban markets while working to strengthen packaging and reach.</p>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-white"><Image src="/images/founder-illustration.png" alt="Catalogue illustration of a woman gathering produce" fill className="object-contain p-8" sizes="(max-width: 1024px) 100vw, 50vw" /></div>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="section-label">People, place &amp; produce</p>
            <h2 className="section-title">A story shaped by the Khasi hills</h2>
            <div className="divider mx-auto" />
            <p className="text-base leading-relaxed" style={{ color: "var(--color-mid-text)" }}>ANNGIE is based in the Khasi Hills, where local food traditions and a rich natural landscape are part of everyday life. Meghalaya&apos;s Biodiversity Board documents wild edible plants used in the Khasi and Jaintia Hills and profiles the perennial shrub <em>Clerodendrum colebrookianum</em>, known locally in Khasi as Dieng Jarem Kynthei. ANNGIE&apos;s catalogue focuses on seasonal fruits including pineapple, mulberry, peach and plum.</p>
            <a href="https://megbiodiversity.nic.in/posters" target="_blank" rel="noreferrer" className="inline-flex mt-4 text-sm font-semibold underline underline-offset-4" style={{ color: "var(--color-leaf-green)" }}>Explore Meghalaya&apos;s biodiversity posters</a>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            <figure className="rounded-3xl overflow-hidden bg-black shadow-sm">
              <video className="w-full aspect-video object-cover" controls preload="metadata" playsInline poster="/images/hero.jpg" aria-label="Video shared by Angie Shirhabs">
                <source src="/videos/anngie-story.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <figcaption className="px-5 py-4 text-sm bg-white" style={{ color: "var(--color-mid-text)" }}>A video shared by Angie Shirhabs.</figcaption>
            </figure>

            <div className="grid sm:grid-cols-2 gap-6">
              <figure className="rounded-3xl overflow-hidden bg-white shadow-sm border" style={{ borderColor: "var(--color-border)" }}>
                <div className="relative aspect-[2/3] bg-[var(--color-warm-cream)]">
                  <Image unoptimized src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Khasi_Traditional_attire.jpg/960px-Khasi_Traditional_attire.jpg" alt="Khasi woman in traditional attire, as identified by the photographer" fill className="object-contain" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                </div>
                <figcaption className="p-4 text-xs leading-relaxed" style={{ color: "var(--color-mid-text)" }}>
                  Khasi traditional attire. Photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Khasi_Traditional_attire.jpg" target="_blank" rel="noreferrer">Wann Majaw / Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>.
                </figcaption>
              </figure>
              <figure className="rounded-3xl overflow-hidden bg-white shadow-sm border" style={{ borderColor: "var(--color-border)" }}>
                <div className="relative aspect-[2/3] bg-[var(--color-warm-cream)]">
                  <Image unoptimized src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Pitcher_Plant_of_Mawlynnong%2C_Meghalaya.jpg/960px-Pitcher_Plant_of_Mawlynnong%2C_Meghalaya.jpg" alt="Pitcher plant photographed in Mawlynnong, Meghalaya" fill className="object-contain" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                </div>
                <figcaption className="p-4 text-xs leading-relaxed" style={{ color: "var(--color-mid-text)" }}>
                  Pitcher plant in Mawlynnong. Photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Pitcher_Plant_of_Mawlynnong,_Meghalaya.jpg" target="_blank" rel="noreferrer">Madhumita Das / Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.
                </figcaption>
              </figure>
              <figure className="rounded-3xl overflow-hidden bg-white shadow-sm border" style={{ borderColor: "var(--color-border)" }}>
                <div className="relative aspect-[2/3] bg-[var(--color-warm-cream)]">
                  <Image unoptimized src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Clerodendrum_colebrookianum_02.jpg/960px-Clerodendrum_colebrookianum_02.jpg" alt="Clerodendrum colebrookianum, a shrub profiled by the Meghalaya Biodiversity Board" fill className="object-contain" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                </div>
                <figcaption className="p-4 text-xs leading-relaxed" style={{ color: "var(--color-mid-text)" }}>
                  <em>Clerodendrum colebrookianum</em>. This specimen was photographed at the Botanical Garden of the University of Zurich. Photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Clerodendrum_colebrookianum_02.jpg" target="_blank" rel="noreferrer">Burkhard Mücke / Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12"><p className="section-label">The founder&apos;s journey</p><h2 className="section-title">From seasonal fruit to finished products</h2><div className="divider mx-auto" /></div>
          <div className="grid md:grid-cols-2 gap-8 text-base leading-relaxed" style={{ color: "var(--color-mid-text)" }}>
            <p>Angieloreta C. Iawphniaw established Angie Shirhabs in 2022 with a vision to transform locally available seasonal fruits into value-added food products. The enterprise focuses on jams, squashes and ready-to-serve beverages.</p>
            <p>ANNGIE&apos;s profile describes a focus on natural processing and locally sourced fruits. The business adds value to seasonal produce and creates rural employment, while working to strengthen packaging and distribution.</p>
          </div>
          <div className="mt-10 rounded-2xl p-6 md:p-8" style={{ background: "var(--color-warm-cream)" }}>
            <p className="section-label">A direction for the future</p>
            <p className="text-lg leading-relaxed" style={{ color: "var(--color-dark-text)" }}>To bring the distinctive flavours of Meghalaya to wider markets while celebrating indigenous ingredients and local food traditions.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-dark-text)" }}>
        <div className="container-custom">
          <div className="text-center mb-12"><p className="section-label" style={{ color: "var(--color-leaf-green-light)" }}>The ANNGIE philosophy</p><h2 className="section-title text-white">Local produce, valued</h2><div className="divider mx-auto" /></div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Sprout, title: "Locally inspired", body: "Celebrating Meghalaya's produce and indigenous ingredients." },
              { icon: Leaf, title: "Authentic flavours", body: "Bringing regional food traditions to everyday dining." },
              { icon: MapPin, title: "Made to be shared", body: "Adding value to seasonal produce and sharing the taste of Meghalaya." },
            ].map((item) => <article key={item.title} className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)" }}>
              <item.icon className="w-7 h-7 mb-5" style={{ color: "var(--color-leaf-green-light)" }} /><h3 className="text-white font-bold mb-3 text-lg" style={{ fontFamily: "var(--font-serif)" }}>{item.title}</h3><p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,.7)" }}>{item.body}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section text-center" style={{ background: "var(--color-warm-cream)" }}>
        <div className="container-custom"><p className="section-label">Find us in Meghalaya</p><h2 className="section-title">Mawpon (H), Mawshynrut Block</h2><p className="section-subtitle mx-auto">West Khasi Hills District, Meghalaya</p><a className="btn-primary mt-6 inline-flex" href={`tel:${BRAND_INFO.phone}`}>Call ANNGIE · {BRAND_INFO.phone}</a></div>
      </section>
    </>
  );
}
