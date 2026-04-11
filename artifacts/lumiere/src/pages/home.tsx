import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { garments } from "@/data/garments";
import { prebuiltLooks } from "@/data/looks";
import { useOutfitStore } from "@/stores/outfit";

// ─── Botanical SVG mark used inline in hero ──────────────────────────────────
function BotanicalHeroMark() {
  return (
    <svg
      width="28"
      height="40"
      viewBox="0 0 28 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="mx-auto"
    >
      <path
        d="M14 2C14 2 2 11 2 21C2 28.18 7.37 34 14 34C20.63 34 26 28.18 26 21C26 11 14 2 14 2Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        className="text-ivory/70"
      />
      <line x1="14" y1="34" x2="14" y2="40" stroke="currentColor" strokeWidth="1" className="text-ivory/70" />
      <line x1="14" y1="12" x2="14" y2="28" stroke="currentColor" strokeWidth="0.75" opacity="0.4" />
      <path d="M14 20 C9 24 5 26 3 27" stroke="currentColor" strokeWidth="0.75" opacity="0.3" />
      <path d="M14 20 C19 24 23 26 25 27" stroke="currentColor" strokeWidth="0.75" opacity="0.3" />
      <path d="M14 16 C11 19 8 21 6 22" stroke="currentColor" strokeWidth="0.75" opacity="0.25" />
      <path d="M14 16 C17 19 20 21 22 22" stroke="currentColor" strokeWidth="0.75" opacity="0.25" />
    </svg>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden hero-grain">
      {/* Video background — Pexels editorial fashion / nature */}
      <div className="absolute inset-0 w-full h-full bg-[#0F1910]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-65"
          poster="/assets/editorial/hero.png"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        >
          {/* Primary: Pexels free fashion editorial video */}
          <source
            src="https://videos.pexels.com/video-files/6605524/6605524-hd_1920_1080_25fps.mp4"
            type="video/mp4"
          />
          {/* Secondary: Pexels flowing fabric / nature */}
          <source
            src="https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_25fps.mp4"
            type="video/mp4"
          />
          {/* Local fallback */}
          <source src="/assets/editorial/hero.mp4" type="video/mp4" />
        </video>

        {/* Fallback image if video fails */}
        <img
          src="/assets/editorial/hero.png"
          alt="LUMIÈRE Editorial"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />

        {/* Layered gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F1910]/50 via-transparent to-[#0F1910]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1910]/30 via-transparent to-[#0F1910]/20" />
      </div>

      {/* Centered brand content */}
      <div className="relative z-10 text-center flex flex-col items-center px-4 max-w-4xl">

        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="block w-10 h-[0.5px] bg-ivory/40" />
          <span className="text-[9px] uppercase tracking-[0.35em] text-ivory/60 font-light">
            Atelier · Los Angeles
          </span>
          <span className="block w-10 h-[0.5px] bg-ivory/40" />
        </motion.div>

        {/* Botanical mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-ivory mb-5"
        >
          <BotanicalHeroMark />
        </motion.div>

        {/* Brand name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[72px] md:text-[108px] lg:text-[128px] text-ivory tracking-[0.06em] leading-none mb-4"
          style={{ fontWeight: 300 }}
        >
          Lumière
        </motion.h1>

        {/* Decorative rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-24 h-[0.5px] bg-ivory/40 mb-7 origin-center"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease: "easeOut" }}
          className="text-petal text-base md:text-xl font-light italic max-w-lg text-center leading-relaxed mb-2"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          "The light has always known you.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.55, ease: "easeOut" }}
          className="text-petal text-base md:text-xl font-light italic max-w-lg text-center leading-relaxed mb-12"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Now let it dress you."
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/builder"
            className="group relative px-9 py-4 uppercase tracking-[0.18em] text-[11px] border border-ivory/40 text-ivory hover:border-rouge overflow-hidden inline-block"
          >
            <span className="relative z-10 transition-colors duration-500">Enter the Studio</span>
            <div className="absolute inset-0 bg-rouge translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[0.4,0,0.2,1]" />
          </Link>
          <Link
            href="/shop"
            className="px-9 py-4 uppercase tracking-[0.18em] text-[11px] text-ivory/55 hover:text-ivory transition-colors duration-300 inline-block"
          >
            The Edit →
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[8px] uppercase tracking-[0.3em] text-ivory/30 mb-1">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[0.5px] h-9 bg-gradient-to-b from-ivory/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}

// ─── PHILOSOPHY ───────────────────────────────────────────────────────────────
function PhilosophySection() {
  return (
    <section className="py-36 px-6 md:px-12 bg-ivory text-charcoal relative overflow-hidden">
      {/* Subtle botanical watermark */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none select-none">
        <svg width="280" height="400" viewBox="0 0 28 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 2C14 2 2 11 2 21C2 28.18 7.37 34 14 34C20.63 34 26 28.18 26 21C26 11 14 2 14 2Z" stroke="#3D5C42" strokeWidth="0.3" fill="none" />
          <line x1="14" y1="34" x2="14" y2="40" stroke="#3D5C42" strokeWidth="0.3" />
          <line x1="14" y1="12" x2="14" y2="28" stroke="#3D5C42" strokeWidth="0.2" />
          <path d="M14 20 C9 24 5 26 3 27" stroke="#3D5C42" strokeWidth="0.2" />
          <path d="M14 20 C19 24 23 26 25 27" stroke="#3D5C42" strokeWidth="0.2" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-rouge/70 block mb-8">The Philosophy</span>
          <h2 className="font-serif text-3xl md:text-5xl mb-10 leading-tight" style={{ fontWeight: 300 }}>
            You are not becoming someone new.<br />
            You are stepping into someone<br />who already exists.
          </h2>
          <div className="w-12 h-[0.5px] bg-rouge/30 mx-auto mb-10" />
          <p className="text-smoke/60 leading-relaxed text-lg max-w-2xl mx-auto font-light">
            Our garments are not costumes — they are architectures of self. Designed in our Los Angeles studio,
            each piece is constructed to hold the weight of memory and the lightness of becoming.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ─── EDITORIAL SECTIONS ───────────────────────────────────────────────────────
function OccasionEditorialSection() {
  const editorialSections = [
    {
      id: 'evening',
      title: 'The Night Edit',
      subtitle: 'Evening & Night Out',
      quote: 'Garments that hold the weight of occasion.',
      image: '/assets/editorial/lookbook1.png',
      dark: true,
    },
    {
      id: 'daywear',
      title: 'The Day Edit',
      subtitle: 'Daywear & Weekend',
      quote: 'Uncompromising tailoring for the rituals of the everyday.',
      image: '/assets/editorial/hero.png',
      dark: false,
    },
    {
      id: 'formal',
      title: 'Formal Architecture',
      subtitle: 'Formal / Gala',
      quote: 'The architecture of ceremony.',
      image: '/assets/editorial/lookbook2.png',
      dark: true,
    },
  ];

  return (
    <>
      {editorialSections.map((section, i) => (
        <section
          key={section.id}
          className={`py-0 overflow-hidden ${section.dark ? 'bg-charcoal text-ivory' : 'bg-[#F2EDE4] text-charcoal'}`}
        >
          <div className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
            {/* Image */}
            <motion.div
              className="w-full md:w-1/2 aspect-[4/5] overflow-hidden relative"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={section.image}
                alt={section.title}
                className="w-full h-full object-cover"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
              />
            </motion.div>

            {/* Text */}
            <motion.div
              className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-16 py-16"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={`text-[9px] uppercase tracking-[0.25em] mb-3 ${section.dark ? 'text-petal/70' : 'text-smoke/40'}`}>
                {section.subtitle}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl mb-6" style={{ fontWeight: 300 }}>{section.title}</h2>
              <p className={`italic font-serif text-lg mb-8 leading-relaxed ${section.dark ? 'text-petal/70' : 'text-smoke/55'}`}>
                "{section.quote}"
              </p>
              <Link
                href={`/shop?occasion=${section.id}`}
                className={`inline-block text-[10px] uppercase tracking-[0.2em] border px-6 py-3 self-start transition-colors duration-300 ${
                  section.dark
                    ? 'border-ivory/25 text-ivory/60 hover:border-rouge hover:text-rouge'
                    : 'border-smoke/25 text-smoke/50 hover:border-rouge hover:text-rouge'
                }`}
              >
                Explore the Edit →
              </Link>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
}

// ─── LOOKS CAROUSEL ───────────────────────────────────────────────────────────
function LooksCarouselSection() {
  const { loadLook } = useOutfitStore();
  const [, setLocation] = useLocation();

  const handleOpenLook = (look: typeof prebuiltLooks[0]) => {
    loadLook(look.garmentIds);
    setLocation('/builder');
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-ivory border-t border-smoke/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-between items-baseline mb-12"
        >
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] text-smoke/35 block mb-2">SS26</span>
            <h2 className="font-serif text-4xl text-charcoal" style={{ fontWeight: 300 }}>Editorial Looks</h2>
          </div>
          <Link href="/lookbook" className="text-[10px] uppercase tracking-[0.18em] text-smoke/45 hover:text-rouge transition-colors">
            View Lookbook →
          </Link>
        </motion.div>

        <div
          className="flex gap-5 overflow-x-auto no-scrollbar pb-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {prebuiltLooks.map((look, i) => (
            <motion.div
              key={look.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group flex-shrink-0 flex flex-col"
              style={{ scrollSnapAlign: 'start', width: 200 }}
            >
              <div
                className="aspect-[3/4] bg-[#EAE5DF] overflow-hidden mb-4 relative cursor-pointer"
                onClick={() => handleOpenLook(look)}
              >
                <img
                  src={look.thumbnail}
                  alt={look.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/15 transition-colors duration-500" />
                <div
                  className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
                  style={{ background: 'linear-gradient(to top, rgba(15,25,16,0.9), transparent)' }}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); handleOpenLook(look); }}
                    className="text-[9px] uppercase tracking-[0.18em] text-ivory"
                  >
                    Open in Studio →
                  </button>
                </div>
                <div
                  className="absolute top-3 left-3 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.12em]"
                  style={{ backgroundColor: 'rgba(61,92,66,0.88)', color: '#F8F4EB' }}
                >
                  {look.occasionLabel}
                </div>
              </div>
              <span className="text-[9px] uppercase tracking-[0.14em] text-smoke/35 mb-1">{look.occasionLabel}</span>
              <span className="font-serif text-lg text-charcoal leading-tight" style={{ fontWeight: 300 }}>{look.name}</span>
              <p className="text-xs text-smoke/45 mt-1 leading-relaxed line-clamp-2">{look.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FEATURED GARMENTS ────────────────────────────────────────────────────────
function FeaturedGarmentsSection() {
  const featured = [
    garments.find(g => g.id === 'drs_corset_gown'),
    garments.find(g => g.id === 'top_silk_corset'),
    garments.find(g => g.id === 'bot_maxi_skirt'),
  ].filter(Boolean);

  const [, setLocation] = useLocation();
  const { setLayer, resetOutfit, setSelectedCategory } = useOutfitStore();

  return (
    <section className="py-24 px-6 md:px-12 bg-[#EDE8DF] border-t border-smoke/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-between items-baseline mb-12"
        >
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] text-smoke/35 block mb-2">The Collection</span>
            <h2 className="font-serif text-4xl text-charcoal" style={{ fontWeight: 300 }}>Selected Pieces</h2>
          </div>
          <Link href="/shop" className="text-[10px] uppercase tracking-[0.18em] text-smoke/45 hover:text-rouge transition-colors">
            View All →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((garment, i) => garment && (
            <motion.div
              key={garment.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col"
            >
              <div
                className="relative aspect-[3/4] bg-[#E4DDD3] mb-5 overflow-hidden cursor-pointer"
                onClick={() => {
                  resetOutfit();
                  setLayer(garment.category, garment);
                  setSelectedCategory(garment.category);
                  setLocation('/builder');
                }}
              >
                <img
                  src={garment.normalizedAssetUrl}
                  alt={garment.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
                  style={{ background: 'linear-gradient(to top, rgba(15,25,16,0.88), transparent)' }}
                >
                  <span className="text-[9px] uppercase tracking-[0.18em] text-ivory">Style in Studio →</span>
                </div>
              </div>
              <span className="font-serif text-xl text-charcoal" style={{ fontWeight: 300 }}>{garment.name}</span>
              <span className="text-gold font-serif mt-1 text-sm">${garment.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BUILDER CTA ──────────────────────────────────────────────────────────────
function StudioCTASection() {
  return (
    <section className="py-36 px-6 md:px-12 bg-[#0F1910] text-ivory flex flex-col items-center text-center relative overflow-hidden">
      {/* Faint botanical background mark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none select-none">
        <svg width="600" height="860" viewBox="0 0 28 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 2C14 2 2 11 2 21C2 28.18 7.37 34 14 34C20.63 34 26 28.18 26 21C26 11 14 2 14 2Z" stroke="#6D9473" strokeWidth="0.3" fill="none" />
          <line x1="14" y1="34" x2="14" y2="40" stroke="#6D9473" strokeWidth="0.3" />
          <line x1="14" y1="12" x2="14" y2="28" stroke="#6D9473" strokeWidth="0.2" />
          <path d="M14 20 C9 24 5 26 3 27" stroke="#6D9473" strokeWidth="0.2" />
          <path d="M14 20 C19 24 23 26 25 27" stroke="#6D9473" strokeWidth="0.2" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center relative z-10"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-petal/50 mb-6">The Studio</span>
        <div className="w-[0.5px] h-10 bg-ivory/15 mb-8" />
        <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight" style={{ fontWeight: 300 }}>
          Compose Your Look
        </h2>
        <p className="text-petal/65 mb-14 max-w-md font-light leading-relaxed text-lg">
          Explore the collection as a system. Layer silhouettes, combine textures,
          and compose the identity that was always waiting for you.
        </p>
        <Link
          href="/builder"
          className="group relative px-12 py-5 uppercase tracking-[0.2em] text-[11px] border border-ivory/20 hover:border-rouge transition-colors duration-300 overflow-hidden"
        >
          <span className="relative z-10 transition-colors duration-500">Enter the Studio</span>
          <div className="absolute inset-0 bg-rouge translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[0.4,0,0.2,1]" />
        </Link>
      </motion.div>
    </section>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="w-full bg-background">
      <HeroSection />
      <PhilosophySection />
      <OccasionEditorialSection />
      <LooksCarouselSection />
      <FeaturedGarmentsSection />
      <StudioCTASection />
    </div>
  );
}
