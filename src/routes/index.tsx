import { useEffect, useRef, useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Armchair,
  CalendarDays,
  Check,
  Clock3,
  Feather,
  Flower2,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { BookingForm } from "@/components/booking-form";
import { EnquiryForm } from "@/components/enquiry-form";
import { contactDetails, media, navigation, packages, sampleTestimonials, treatments } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Your Brand | Premium Foot Reflexology & Wellness" },
      {
        name: "description",
        content:
          "Discover premium foot reflexology, combination therapies and full-body wellness experiences. Explore treatments and request your preferred appointment.",
      },
      { property: "og:title", content: "Your Brand | Premium Foot Reflexology & Wellness" },
      {
        property: "og:description",
        content: "A quieter kind of luxury. Explore restorative wellness rituals and request your preferred session.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WellnessHome,
});

function BrandMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M24 5c-1.8 8.5-8 11.2-8 18.5C16 29.4 19.2 34 24 40c4.8-6 8-10.6 8-16.5C32 16.2 25.8 13.5 24 5Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M24 13v21M17.5 21.5c3.8.8 5.8 3.3 6.5 6.5M30.5 21.5c-3.8.8-5.8 3.3-6.5 6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-[10px] font-semibold tracking-[0.26em] uppercase ${light ? "text-gold" : "text-bronze"}`}>
      <span className="h-px w-8 bg-current" />
      {children}
    </div>
  );
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Flower2, title: "Relaxing atmosphere", text: "A calm setting designed to help you leave the pace of the day behind." },
  { icon: SlidersHorizontal, title: "Personalised experiences", text: "Your preferences guide the pace, pressure and focus of your session." },
  { icon: Sparkles, title: "Multiple treatments", text: "Choose focused foot care, combined therapies or a full-body experience." },
  { icon: HeartHandshake, title: "Thoughtful service", text: "Clear communication and attentive care from enquiry to appointment." },
  { icon: Armchair, title: "Comfortable environment", text: "Considered details, warm materials and space to properly unwind." },
  { icon: CalendarDays, title: "Easy booking", text: "Choose your treatment and preferred time with a simple request form." },
];

const HERO_VIDEO_PLAYBACK_RATE = 0.5;

function applyHeroVideoPlayback(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.defaultPlaybackRate = HERO_VIDEO_PLAYBACK_RATE;
  video.playbackRate = HERO_VIDEO_PLAYBACK_RATE;
}

function WellnessHome() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const heroRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 55]);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    applyHeroVideoPlayback(video);
    if (!video.paused && video.readyState >= 2) {
      setHeroVideoPlaying(true);
    }
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          applyHeroVideoPlayback(video);
          setHeroVideoPlaying(true);
        })
        .catch(() => {
          // Fallback hero image remains visible if the browser blocks autoplay.
        });
    } else if (!video.paused) {
      setHeroVideoPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function goTo(target: string) {
    setMenuOpen(false);
    scrollToSection(target);
  }

  function bookTreatment(treatment = "") {
    setSelectedTreatment(treatment);
    scrollToSection("booking");
  }

  function showWhatsAppDemo() {
    toast.info("WhatsApp is ready to connect", {
      description: "Add your business WhatsApp number in the central site data before launch.",
    });
  }

  return (
    <main className="overflow-clip bg-background text-foreground">
      {mounted && <span data-testid="client-ready" hidden />}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || menuOpen ? "border-b border-cream/10 bg-forest-deep/95 py-3 shadow-soft backdrop-blur-xl" : "bg-transparent py-5"}`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <button type="button" onClick={() => goTo("home")} className="group flex items-center gap-3 text-left text-cream" aria-label="Your Brand, back to home">
            <BrandMark className="size-9 text-gold transition-transform duration-500 group-hover:rotate-6" />
            <span>
              <span className="block font-display text-[22px] leading-none tracking-[0.12em]">YOUR BRAND</span>
              <span className="mt-1 block text-[7px] font-medium tracking-[0.3em] text-cream/60 uppercase">Reflexology & Wellness</span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <button key={item.target} type="button" onClick={() => goTo(item.target)} className="relative py-2 text-[10px] font-medium tracking-[0.14em] text-cream/75 uppercase transition after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform hover:text-cream hover:after:origin-left hover:after:scale-x-100">
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => bookTreatment()} className="hidden h-11 items-center gap-2 border border-gold/60 px-5 text-[10px] font-semibold tracking-[0.14em] text-gold uppercase transition hover:bg-gold hover:text-forest-deep sm:flex">
              Book appointment <ArrowUpRight className="size-3.5" />
            </button>
            <button type="button" onClick={() => setMenuOpen((open) => !open)} className="flex size-11 items-center justify-center border border-cream/20 text-cream xl:hidden" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}>
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div id="mobile-navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-forest-deep px-6 pt-28 pb-10 xl:hidden">
            <nav className="flex h-full flex-col" aria-label="Mobile navigation">
              <div className="flex flex-col">
                {navigation.map((item, index) => (
                  <motion.button
                    key={item.target}
                    type="button"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    onClick={() => goTo(item.target)}
                    className="flex items-center justify-between border-b border-cream/10 py-4 text-left font-display text-3xl text-cream"
                  >
                    {item.label}<ArrowUpRight className="size-5 text-gold" />
                  </motion.button>
                ))}
              </div>
              <button type="button" onClick={() => bookTreatment()} className="mt-auto flex h-14 items-center justify-center gap-3 bg-gold text-xs font-semibold tracking-[0.16em] text-forest-deep uppercase">
                Book appointment <ArrowRight className="size-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <section ref={heroRef} id="home" className="relative flex min-h-[760px] items-center overflow-hidden bg-forest-deep pt-28 text-cream sm:min-h-[820px] lg:h-svh lg:min-h-[760px]">
        <motion.div style={{ y: reduceMotion ? 0 : mediaY }} className="absolute -inset-y-20 inset-x-0">
          <img src={media.hero} alt="A calming professional foot reflexology treatment in a candlelit spa" className="absolute inset-0 size-full scale-105 object-cover" fetchPriority="high" />
          <video
            ref={heroVideoRef}
            src={media.heroVideo}
            className={`absolute inset-0 size-full scale-105 object-cover transition-opacity duration-500 ${heroVideoPlaying ? "opacity-100" : "opacity-0"}`}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={media.hero}
            aria-hidden="true"
            tabIndex={-1}
            onLoadedMetadata={(event) => applyHeroVideoPlayback(event.currentTarget)}
            onCanPlay={(event) => {
              const video = event.currentTarget;
              applyHeroVideoPlayback(video);
              if (video.paused) {
                video.play().catch(() => {});
              }
            }}
            onPlay={(event) => applyHeroVideoPlayback(event.currentTarget)}
            onPlaying={(event) => {
              applyHeroVideoPlayback(event.currentTarget);
              setHeroVideoPlaying(true);
            }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-hero-vignette" />

        <motion.div style={{ y: reduceMotion ? 0 : contentY }} className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-32 sm:px-8 lg:px-12 lg:pb-20">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="max-w-4xl">
            <div className="mb-7 flex items-center gap-4 text-[10px] font-medium tracking-[0.28em] text-gold uppercase">
              <span className="h-px w-10 bg-gold" /> Foot reflexology <span className="text-cream/35">•</span> Wellness
            </div>
            <h1 className="font-display text-[clamp(3.6rem,8.2vw,8rem)] leading-[0.88] font-light tracking-[-0.035em] text-balance">
              Reconnect with<br />your body.<br /><span className="text-gold-light italic">Rediscover your balance.</span>
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-7 font-light text-cream/70 sm:text-base sm:leading-8">
              Experience premium wellness therapies designed to relax your body, restore balance and refresh your mind.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={() => goTo("treatments")} className="group flex h-14 items-center justify-center gap-4 bg-gold px-7 text-[11px] font-semibold tracking-[0.16em] text-forest-deep uppercase transition hover:bg-gold-light">
                Explore our treatments <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button type="button" onClick={() => bookTreatment()} className="group flex h-14 items-center justify-center gap-4 border border-cream/35 px-7 text-[11px] font-semibold tracking-[0.16em] text-cream uppercase transition hover:border-cream hover:bg-cream hover:text-forest-deep">
                Book your session <CalendarDays className="size-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-cream/12">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
            <p className="hidden text-[9px] tracking-[0.24em] text-cream/45 uppercase sm:block">A quieter kind of luxury</p>
            <button type="button" onClick={() => goTo("about")} className="flex items-center gap-3 text-[9px] tracking-[0.22em] text-cream/60 uppercase transition hover:text-gold">
              Scroll to discover <ArrowDown className="size-4 animate-scroll-cue" />
            </button>
            <p className="hidden text-[9px] tracking-[0.24em] text-cream/45 uppercase md:block">Your time. Your pace.</p>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-16 bg-ivory py-24 sm:py-32 lg:py-40">
        <div className="mx-auto grid max-w-[1360px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-24 lg:px-12">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] max-h-[720px] overflow-hidden">
              <img src={media.about} alt="A guest enjoying a peaceful wellness treatment" loading="lazy" className="size-full object-cover transition-transform duration-1000 hover:scale-[1.03]" />
            </div>
            <div className="absolute -right-3 -bottom-8 max-w-[260px] border border-gold/25 bg-forest p-7 text-cream shadow-elegant sm:-right-8 sm:p-8">
              <Leaf className="mb-5 size-7 text-gold" strokeWidth={1.2} />
              <p className="font-display text-2xl leading-tight italic">“Make space for stillness.”</p>
              <p className="mt-4 text-[9px] tracking-[0.2em] text-cream/50 uppercase">Your wellness ritual</p>
            </div>
            <div className="absolute -top-5 -left-5 -z-10 size-36 border border-gold/30" />
          </Reveal>

          <Reveal delay={0.12}>
            <SectionLabel>Our philosophy</SectionLabel>
            <h2 className="mt-7 font-display text-5xl leading-[1.02] font-light tracking-[-0.025em] text-forest sm:text-6xl lg:text-7xl">Wellness begins<br /><span className="text-bronze italic">with you.</span></h2>
            <p className="mt-8 max-w-lg text-base leading-8 text-forest/65">
              Discover a relaxing wellness experience where expert therapeutic techniques meet a peaceful environment. Our treatments are designed to help you unwind, refresh and enjoy a moment of complete relaxation.
            </p>
            <p className="mt-5 max-w-lg text-sm leading-7 text-forest/55">
              Every visit starts with your preferences. Choose the treatment and pace that feel right, then allow yourself an unhurried moment of care.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-forest/12 py-7">
              <div><p className="font-display text-4xl text-forest">05</p><p className="mt-1 text-[9px] tracking-[0.16em] text-forest/50 uppercase">Wellness treatments</p></div>
              <div><p className="font-display text-4xl text-forest">60–90</p><p className="mt-1 text-[9px] tracking-[0.16em] text-forest/50 uppercase">Minutes for yourself</p></div>
            </div>
            <button type="button" onClick={() => goTo("treatments")} className="group mt-9 inline-flex items-center gap-4 border-b border-forest pb-2 text-[10px] font-semibold tracking-[0.18em] text-forest uppercase transition hover:border-bronze hover:text-bronze">
              Find your treatment <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      <section id="treatments" className="scroll-mt-16 bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <SectionLabel>Our wellness services</SectionLabel>
              <h2 className="mt-6 font-display text-5xl leading-none font-light text-forest sm:text-6xl lg:text-7xl">Choose your moment<br /><span className="text-bronze italic">of restoration.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-forest/55 md:pb-2">From focused foot rituals to spacious full-body sessions, each experience is an invitation to slow down.</p>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment, index) => (
              <Reveal key={treatment.id} delay={(index % 3) * 0.08} className={index === 3 ? "lg:col-start-1" : ""}>
                <article className="group h-full border-b border-forest/15 pb-7">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sage">
                    <img src={treatment.image} alt={treatment.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    <div className="absolute top-4 left-4 bg-ivory/90 px-3 py-2 text-[9px] font-semibold tracking-[0.16em] text-forest uppercase backdrop-blur-sm">{String(index + 1).padStart(2, "0")} / Ritual</div>
                  </div>
                  <div className="mt-6 flex items-center justify-between text-[9px] font-semibold tracking-[0.16em] text-bronze uppercase">
                    <span className="flex items-center gap-2"><Clock3 className="size-3.5" />{treatment.duration}</span>
                    <span>From {treatment.price}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[28px] leading-tight text-forest">{treatment.name}</h3>
                  <p className="mt-3 min-h-[66px] text-sm leading-6 text-forest/58">{treatment.description}</p>
                  <button type="button" onClick={() => bookTreatment(treatment.name)} className="group/button mt-5 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-forest uppercase" aria-label={`Book ${treatment.name}`}>
                    Book now <span className="flex size-8 items-center justify-center rounded-full border border-forest/25 transition group-hover/button:border-forest group-hover/button:bg-forest group-hover/button:text-cream"><ArrowUpRight className="size-3.5" /></span>
                  </button>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.16} className="flex items-center justify-center border border-forest/15 bg-sage/35 p-9 text-center md:col-span-2 lg:col-span-1">
              <div>
                <Feather className="mx-auto size-8 text-bronze" strokeWidth={1.2} />
                <h3 className="mt-5 font-display text-3xl text-forest">Not sure what to choose?</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-forest/55">Tell us how you would like to feel, and we can help you explore the most suitable session.</p>
                <button type="button" onClick={() => goTo("contact")} className="mt-6 border-b border-forest pb-1 text-[10px] font-semibold tracking-[0.16em] text-forest uppercase">Ask a question</button>
              </div>
            </Reveal>
          </div>
          <p className="mt-8 text-right text-[10px] text-forest/40">* Demonstration prices, editable in the central site data.</p>
        </div>
      </section>

      <section id="services" className="scroll-mt-16 bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center"><SectionLabel>The experience</SectionLabel></div>
            <h2 className="mt-6 font-display text-5xl font-light text-forest sm:text-6xl">Considered in <span className="text-bronze italic">every detail.</span></h2>
          </Reveal>
          <div className="mt-14 grid border-t border-l border-forest/12 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delay={(index % 3) * 0.06} className="h-full">
                  <div className="group h-full border-r border-b border-forest/12 p-8 transition-colors duration-500 hover:bg-cream sm:p-10">
                    <div className="flex items-start justify-between">
                      <Icon className="size-7 text-bronze transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.2} />
                      <span className="font-display text-sm text-forest/30">0{index + 1}</span>
                    </div>
                    <h3 className="mt-9 font-display text-2xl text-forest">{benefit.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-forest/55">{benefit.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="packages" className="relative scroll-mt-16 overflow-hidden bg-forest py-24 text-cream sm:py-32">
        <div className="absolute -top-32 -right-32 size-96 rounded-full border border-gold/10" />
        <div className="absolute -top-20 -right-20 size-72 rounded-full border border-gold/10" />
        <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center"><SectionLabel light>Premium packages</SectionLabel></div>
            <h2 className="mt-6 font-display text-5xl leading-tight font-light sm:text-6xl">A ritual for <span className="text-gold italic">every rhythm.</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-cream/55">Simple, considered wellness experiences. Choose the time and focus that suit your day.</p>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-center">
            {packages.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.08}>
                <article className={`relative flex min-h-[500px] flex-col border p-8 sm:p-10 ${item.featured ? "border-gold/60 bg-cream py-12 text-forest shadow-elegant" : "border-cream/15 bg-forest-deep/25 text-cream"}`}>
                  {item.featured && <span className="absolute top-0 right-8 -translate-y-1/2 bg-gold px-4 py-2 text-[8px] font-semibold tracking-[0.18em] text-forest uppercase">Most spacious choice</span>}
                  <p className={`text-[9px] font-semibold tracking-[0.22em] uppercase ${item.featured ? "text-bronze" : "text-gold"}`}>{item.category}</p>
                  <h3 className="mt-5 font-display text-4xl">{item.name}</h3>
                  <div className={`mt-7 flex items-end gap-2 border-b pb-7 ${item.featured ? "border-forest/12" : "border-cream/12"}`}>
                    <span className="font-display text-6xl leading-none">{item.price}</span>
                    <span className={`pb-1 text-[10px] ${item.featured ? "text-forest/50" : "text-cream/45"}`}>from / session</span>
                  </div>
                  <p className={`mt-6 text-sm leading-6 ${item.featured ? "text-forest/60" : "text-cream/55"}`}>{item.description}</p>
                  <div className={`mt-4 flex items-center gap-2 text-[10px] tracking-[0.12em] uppercase ${item.featured ? "text-bronze" : "text-gold"}`}><Clock3 className="size-3.5" />{item.duration}</div>
                  <ul className="mt-7 space-y-3">
                    {item.inclusions.map((inclusion) => (
                      <li key={inclusion} className={`flex items-center gap-3 text-sm ${item.featured ? "text-forest/65" : "text-cream/65"}`}><Check className="size-4 shrink-0 text-gold" />{inclusion}</li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => bookTreatment(treatments[index * 2 > 2 ? 4 : index * 2]?.name ?? "")} className={`mt-auto flex h-13 items-center justify-center gap-3 pt-4 text-[10px] font-semibold tracking-[0.16em] uppercase transition ${item.featured ? "mt-8 bg-forest text-cream hover:bg-forest-light" : "mt-8 border border-gold/50 text-gold hover:bg-gold hover:text-forest"}`}>
                    Request this ritual <ArrowRight className="size-4" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-[10px] text-cream/35">Demonstration packages and prices. Replace with your own offerings before launch.</p>
        </div>
      </section>

      <section id="gallery" className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><SectionLabel>Inside the experience</SectionLabel><h2 className="mt-6 font-display text-5xl font-light text-forest sm:text-6xl">Space to <span className="text-bronze italic">exhale.</span></h2></div>
            <p className="max-w-sm text-sm leading-7 text-forest/55">Warm textures, quiet surroundings and treatments that invite you to be fully present.</p>
          </Reveal>
          <div className="mt-14 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
            {[
              { image: media.interior, alt: "A serene luxury wellness spa lounge", label: "The wellness lounge", style: "sm:col-span-2 lg:col-span-7 lg:row-span-2" },
              { image: treatments[0]?.image ?? media.hero, alt: "Focused foot reflexology therapy", label: "Foot reflexology", style: "lg:col-span-5" },
              { image: treatments[4]?.image ?? media.about, alt: "A private wellness treatment suite", label: "Private treatment suites", style: "lg:col-span-5" },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 0.08} className={`${item.style} min-h-[280px] lg:min-h-0`}>
                <figure className="group relative size-full min-h-[280px] overflow-hidden lg:min-h-0">
                  <img src={item.image} alt={item.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gallery-overlay opacity-70 transition group-hover:opacity-90" />
                  <figcaption className="absolute bottom-5 left-5 flex items-center gap-3 text-[9px] font-semibold tracking-[0.18em] text-cream uppercase"><span className="h-px w-6 bg-gold" />{item.label}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="border-y border-forest/10 bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Reveal className="text-center">
            <div className="flex justify-center"><SectionLabel>Sample testimonials</SectionLabel></div>
            <h2 className="mt-6 font-display text-5xl font-light text-forest">Kind words, <span className="text-bronze italic">thoughtfully shared.</span></h2>
            <p className="mt-4 text-xs text-forest/45">Layout preview only — these are sample reviews, not genuine customer testimonials.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {sampleTestimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.08}>
                <figure className="flex h-full min-h-[290px] flex-col border border-forest/12 bg-cream p-8">
                  <div className="font-display text-6xl leading-none text-gold">“</div>
                  <blockquote className="mt-2 font-display text-2xl leading-8 text-forest/85 italic">{testimonial.quote}</blockquote>
                  <figcaption className="mt-auto pt-7">
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-forest uppercase">{testimonial.name}</p>
                    <p className="mt-1 text-xs text-forest/45">{testimonial.treatment} · Sample review</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="scroll-mt-16 bg-forest-deep py-24 text-cream sm:py-32">
        <div className="mx-auto grid max-w-[1360px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:px-12">
          <Reveal>
            <SectionLabel light>Your time to unwind</SectionLabel>
            <h2 className="mt-7 font-display text-5xl leading-[1.02] font-light sm:text-6xl">Begin your<br /><span className="text-gold italic">wellness ritual.</span></h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-cream/55">Choose your treatment and preferred time. Once connected to your business inbox, your appointment request can be confirmed personally.</p>
            <div className="mt-10 space-y-6 border-t border-cream/12 pt-8">
              <div className="flex gap-4"><CalendarDays className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.3} /><div><h3 className="text-sm font-medium">Choose your preferred moment</h3><p className="mt-1 text-xs leading-5 text-cream/45">Date and time requests remain subject to confirmation.</p></div></div>
              <div className="flex gap-4"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.3} /><div><h3 className="text-sm font-medium">A simple, considered request</h3><p className="mt-1 text-xs leading-5 text-cream/45">Only the details needed to arrange your session.</p></div></div>
            </div>
            <button type="button" onClick={showWhatsAppDemo} className="group mt-10 inline-flex items-center gap-3 border border-cream/20 px-5 py-4 text-[10px] font-semibold tracking-[0.15em] text-cream uppercase transition hover:border-gold hover:text-gold">
              <MessageCircle className="size-4" /> Book through WhatsApp <ArrowUpRight className="size-3.5" />
            </button>
          </Reveal>
          <Reveal delay={0.1}>
            <BookingForm selectedTreatment={selectedTreatment} onTreatmentChange={setSelectedTreatment} />
          </Reveal>
        </div>
      </section>

      <section id="contact" className="scroll-mt-16 bg-forest py-24 text-cream sm:py-32">
        <div className="mx-auto grid max-w-[1360px] gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-12">
          <Reveal>
            <SectionLabel light>Visit & connect</SectionLabel>
            <h2 className="mt-7 font-display text-5xl font-light sm:text-6xl">We are here<br /><span className="text-gold italic">to help.</span></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-cream/55">Questions about a treatment or planning your first visit? Send a note using the enquiry form.</p>
            <div className="mt-10 grid gap-7 sm:grid-cols-2">
              {[
                { icon: Phone, label: "Phone", value: contactDetails.phone },
                { icon: MessageCircle, label: "WhatsApp", value: contactDetails.whatsapp },
                { icon: Mail, label: "Email", value: contactDetails.email },
                { icon: MapPin, label: "Location", value: contactDetails.location },
              ].map((item) => (
                <div key={item.label} className="flex gap-3"><item.icon className="mt-0.5 size-4 shrink-0 text-gold" /><div><p className="text-[9px] font-semibold tracking-[0.18em] text-cream/45 uppercase">{item.label}</p><p className="mt-2 text-sm break-words text-cream/75">{item.value}</p></div></div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-3 border-t border-cream/12 pt-7"><Clock3 className="size-4 text-gold" /><div><p className="text-[9px] font-semibold tracking-[0.18em] text-cream/45 uppercase">Opening hours</p><p className="mt-2 text-sm text-cream/75">{contactDetails.hours}</p></div></div>
          </Reveal>
          <Reveal delay={0.12} className="lg:pt-16">
            <p className="font-display text-3xl">Make an enquiry</p>
            <p className="mt-2 text-xs text-cream/45">Demonstration form — no message will be sent.</p>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-cream/10 bg-forest-deep px-5 pt-16 pb-8 text-cream sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr_1fr]">
            <div>
              <button type="button" onClick={() => goTo("home")} className="flex items-center gap-3 text-left"><BrandMark className="size-10 text-gold" /><span><span className="block font-display text-2xl tracking-[0.12em]">YOUR BRAND</span><span className="text-[7px] tracking-[0.28em] text-cream/45 uppercase">Reflexology & Wellness</span></span></button>
              <p className="mt-6 max-w-xs text-sm leading-7 text-cream/45">A demonstration website for a premium foot reflexology, spa and wellness therapy experience.</p>
              <div className="mt-6 flex gap-5">
                {["Instagram", "Facebook"].map((social) => <button key={social} type="button" onClick={() => toast.info(`Add your ${social} link before launch.`)} className="text-[9px] tracking-[0.16em] text-cream/55 uppercase transition hover:text-gold">{social}</button>)}
              </div>
            </div>
            <div>
              <h3 className="text-[10px] font-semibold tracking-[0.18em] text-gold uppercase">Explore</h3>
              <div className="mt-5 flex flex-col items-start gap-3">{navigation.slice(1).map((item) => <button key={item.target} type="button" onClick={() => goTo(item.target)} className="text-sm text-cream/50 transition hover:text-cream">{item.label}</button>)}</div>
            </div>
            <div>
              <h3 className="text-[10px] font-semibold tracking-[0.18em] text-gold uppercase">Treatments</h3>
              <div className="mt-5 flex flex-col items-start gap-3">{treatments.slice(0, 4).map((treatment) => <button key={treatment.id} type="button" onClick={() => bookTreatment(treatment.name)} className="text-left text-sm leading-5 text-cream/50 transition hover:text-cream">{treatment.name}</button>)}</div>
            </div>
            <div>
              <h3 className="text-[10px] font-semibold tracking-[0.18em] text-gold uppercase">Contact</h3>
              <div className="mt-5 space-y-3 text-sm leading-6 text-cream/50"><p>{contactDetails.phone}</p><p className="break-words">{contactDetails.email}</p><p>{contactDetails.location}</p><p>{contactDetails.hours}</p></div>
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-cream/10 pt-7 text-[9px] tracking-[0.1em] text-cream/30 uppercase sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Your Brand. Demonstration website.</p><p>Replace all placeholders before launch.</p></div>
        </div>
      </footer>

      <button type="button" onClick={showWhatsAppDemo} className="fixed right-5 bottom-5 z-30 flex size-13 items-center justify-center rounded-full bg-gold text-forest-deep shadow-elegant transition hover:-translate-y-1 hover:bg-gold-light sm:right-7 sm:bottom-7" aria-label="WhatsApp booking demo">
        <MessageCircle className="size-5" />
      </button>
    </main>
  );
}
