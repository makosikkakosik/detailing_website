"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gem,
  Instagram,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Shield,
  Sparkles,
  Star,
  Wand2,
  X,
  Zap
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const heroImage =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=85";
const aboutImage =
  "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1600&q=85";
const ctaImage =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=85";

const services = [
  {
    icon: Shield,
    title: "Window Tinting",
    text: "Heat rejection films with precision fitment, clean edges, and a factory-grade finish."
  },
  {
    icon: Sparkles,
    title: "Ceramic Coating",
    text: "Deep gloss, hydrophobic protection, and long-term resistance for daily and collector cars."
  },
  {
    icon: BadgeCheck,
    title: "Paint Protection Film",
    text: "Invisible impact defense for bumpers, hoods, mirrors, sills, and full-body protection."
  },
  {
    icon: Wand2,
    title: "Interior Detailing",
    text: "Leather, alcantara, plastics, carpets, and vents restored with premium safe chemistry."
  },
  {
    icon: Gem,
    title: "Paint Correction",
    text: "Multi-stage polishing to remove swirls, haze, oxidation, and washing defects."
  },
  {
    icon: Zap,
    title: "Exterior Protection",
    text: "Glass, wheels, trim, and paint sealed for easy maintenance and showroom presence."
  }
];

const portfolio = [
  {
    title: "Porsche 911 Turbo",
    type: "Protection",
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    tall: true
  },
  {
    title: "Mercedes AMG GT",
    type: "Ceramic",
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Range Rover Vogue",
    type: "Interior",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
    tall: true
  },
  {
    title: "BMW M4 Competition",
    type: "Correction",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Audi RS Studio",
    type: "Tint",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Lamborghini Detail",
    type: "Protection",
    image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1200&q=80",
    tall: true
  }
];

const testimonials = [
  {
    name: "Daniyar S.",
    vehicle: "Porsche Cayenne",
    text: "The gloss and paint clarity changed completely. The team explained every stage and delivered exactly on time.",
    image: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=300&q=80"
  },
  {
    name: "Amina K.",
    vehicle: "Mercedes S-Class",
    text: "Interior detailing felt boutique-level. Every surface looked fresh without harsh smell or cheap shine.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80"
  },
  {
    name: "Ruslan T.",
    vehicle: "BMW X7",
    text: "PPF edges are almost invisible. This is the level of craft you want on an expensive car.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
  }
];

const stats = [
  ["20+", "Years Experience"],
  ["100%", "Premium Materials"],
  ["12 mo", "Warranty Included"],
  ["3000+", "Cars Served"]
];

function MagneticButton({
  children,
  href,
  variant = "gold",
  className = ""
}: {
  children: React.ReactNode;
  href: string;
  variant?: "gold" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  function onMove(event: React.MouseEvent<HTMLAnchorElement>) {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
  }

  function onLeave() {
    const element = ref.current;
    if (element) element.style.transform = "translate(0, 0)";
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`magnetic inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold uppercase tracking-[0.16em] duration-500 ease-luxury ${
        variant === "gold"
          ? "bg-gold-gradient text-ink shadow-glow hover:shadow-[0_0_60px_rgba(212,175,55,0.36)]"
          : "border border-gold/30 bg-white/5 text-white hover:border-gold/70 hover:bg-gold/10 hover:shadow-glow"
      } ${className}`}
    >
      {children}
    </a>
  );
}

function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative text-center"
          >
            <div className="absolute inset-0 blur-3xl bg-gold/20" />
            <div className="relative font-display text-6xl tracking-wide text-white md:text-8xl">
              RUSTAM
            </div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2 h-px bg-gold-gradient"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = ["Services", "Portfolio", "Reviews", "About", "Contact"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-gold/15 bg-ink/72 shadow-2xl shadow-black/30 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="container-lux flex h-20 items-center justify-between">
        <a href="#home" className="group flex items-center gap-3" aria-label="Rustam Detailing home">
          <span className="grid size-11 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold shadow-glow">
            <Car size={21} />
          </span>
          <span>
            <span className="block font-display text-3xl leading-none tracking-wide">RUSTAM</span>
            <span className="block text-[0.62rem] font-bold uppercase tracking-[0.34em] text-gold">Detailing</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-bold uppercase tracking-[0.18em] text-white/74 transition hover:text-gold"
            >
              {link}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <MagneticButton href="#contact" className="min-h-11 px-5 py-2 text-xs">
            Book Now
          </MagneticButton>
        </div>
        <button
          className="grid size-11 place-items-center rounded-full border border-gold/25 bg-white/5 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gold/15 bg-ink/92 backdrop-blur-xl lg:hidden"
          >
            <div className="container-lux grid gap-4 py-6">
              {links.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)} className="text-lg uppercase tracking-[0.18em]">
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, { stiffness: 80, damping: 24 });
  const springY = useSpring(y, { stiffness: 80, damping: 24 });

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX - 260);
      y.set(event.clientY - 260);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-40 hidden size-[520px] rounded-full bg-gold/10 blur-3xl lg:block"
      style={{ x: springX, y: springY }}
    />
  );
}

function useSiteAnimations() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.18, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.set(".reveal", { opacity: 0, y: 36 });
      gsap.set(".mask-line > span", { y: "105%" });
      gsap.to(".hero-bg", { scale: 1, duration: 1.8, delay: 0.25, ease: "power3.out" });
      gsap.to(".mask-line > span", {
        y: 0,
        duration: 1.05,
        delay: 0.55,
        stagger: 0.12,
        ease: "power4.out"
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.to(element, {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 84%" }
        });
      });
      gsap.utils.toArray<HTMLElement>(".parallax").forEach((element) => {
        gsap.to(element, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true }
        });
      });
    });

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-end overflow-hidden pb-14 pt-32 md:items-center md:pb-0">
      <div className="hero-bg absolute inset-0 scale-110">
        <Image src={heroImage} alt="Black luxury sports car in a detailing studio" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.95),rgba(10,10,10,0.52),rgba(10,10,10,0.8)),linear-gradient(0deg,#0A0A0A_0%,rgba(10,10,10,0)_42%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_28%,rgba(212,175,55,0.18),transparent_28rem)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 28 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute size-1 rounded-full bg-gold/50"
            style={{ left: `${(index * 37) % 100}%`, top: `${(index * 19) % 100}%` }}
            animate={{ y: [0, -26, 0], opacity: [0.2, 0.75, 0.2] }}
            transition={{ duration: 4 + (index % 5), repeat: Infinity, delay: index * 0.12 }}
          />
        ))}
      </div>
      <div className="container-lux relative z-10 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
        <div>
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-gold/25 bg-white/5 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-gold backdrop-blur">
            <Sparkles size={14} />
            Premium studio in Kazakhstan
          </div>
          <h1 className="font-display text-[4rem] leading-[0.82] tracking-wide text-white sm:text-[7rem] lg:text-[9.6rem]">
            <span className="mask-line"><span>Professional</span></span>
            <br />
            <span className="mask-line"><span>Detailing</span></span>
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-display text-5xl leading-none tracking-wide sm:text-7xl">
            {["Protect", "Restore", "Transform"].map((word) => (
              <span key={word} className="mask-line gold-text">
                <span>{word}</span>
              </span>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-muted md:text-xl"
          >
            Premium detailing services with over 20 years of experience, engineered for gloss, protection, and a showroom-level finish.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.8 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticButton href="#contact">
              Get Consultation <ArrowRight size={17} />
            </MagneticButton>
            <MagneticButton href="https://wa.me/77000000000?text=Hello%20Rustam%20Detailing" variant="dark">
              <MessageCircle size={17} /> WhatsApp
            </MagneticButton>
          </motion.div>
        </div>
        <div className="reveal gold-border rounded-[2rem] bg-white/[0.045] p-5 backdrop-blur-xl">
          <div className="grid grid-cols-2 gap-3">
            {stats.map(([number, label]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-ink/45 p-5">
                <div className="font-display text-5xl leading-none text-gold-light">{number}</div>
                <div className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-muted">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="container-lux grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="reveal relative min-h-[520px] overflow-hidden rounded-[2rem] border border-gold/15">
          <Image src={aboutImage} alt="Premium black car polished under studio lights" fill sizes="(min-width: 1024px) 48vw, 100vw" className="parallax scale-110 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-gold/20 bg-black/45 p-5 backdrop-blur-xl">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold">Studio-grade process</p>
            <p className="mt-2 text-muted">Clean lighting, careful prep, exact film edges, and controlled curing.</p>
          </div>
        </div>
        <div className="reveal">
          <p className="section-eyebrow">About Rustam</p>
          <h2 className="mt-4 font-display text-6xl leading-none tracking-wide md:text-8xl">
            Luxury care for cars that deserve attention.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Rustam Detailing blends master craftsmanship, premium materials, and a showroom environment for protective film, ceramic systems, polishing, tint, and interior restoration. Every vehicle receives an inspection-led plan and a finish that feels deliberate from every angle.
          </p>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {stats.map(([number, label]) => (
              <div key={label} className="gold-border rounded-3xl bg-graphite/80 p-6">
                <div className="font-display text-5xl text-gold">{number}</div>
                <div className="mt-2 font-bold uppercase tracking-[0.16em] text-white">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-carbon py-24 md:py-32">
      <div className="container-lux">
        <div className="reveal max-w-3xl">
          <p className="section-eyebrow">Services</p>
          <h2 className="mt-4 font-display text-6xl leading-none tracking-wide md:text-8xl">Protection, correction, and presence.</h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="reveal group gold-border rounded-[1.6rem] bg-graphite p-7 transition duration-500 ease-luxury hover:-translate-y-2 hover:bg-[#1d1d1d] hover:shadow-gold-soft"
                style={{ transitionDelay: `${index * 35}ms` }}
              >
                <div className="grid size-16 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold transition group-hover:scale-110 group-hover:shadow-glow">
                  <Icon size={28} />
                </div>
                <h3 className="mt-8 font-display text-4xl tracking-wide">{service.title}</h3>
                <p className="mt-4 leading-7 text-muted">{service.text}</p>
                <div className="mt-7 flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.18em] text-gold">
                  Explore <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<(typeof portfolio)[number] | null>(null);
  const filters = ["All", "Protection", "Ceramic", "Interior", "Correction", "Tint"];
  const visible = filter === "All" ? portfolio : portfolio.filter((item) => item.type === filter);

  return (
    <section id="portfolio" className="bg-ink py-24 md:py-32">
      <div className="container-lux">
        <div className="reveal flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-eyebrow">Portfolio</p>
            <h2 className="mt-4 font-display text-6xl leading-none tracking-wide md:text-8xl">Cinematic finishes.</h2>
          </div>
          <div className="flex max-w-full gap-2 overflow-x-auto rounded-full border border-gold/15 bg-white/[0.04] p-2">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] transition ${
                  filter === item ? "bg-gold text-ink" : "text-muted hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="masonry mt-12">
          {visible.map((item) => (
            <button
              key={item.title}
              onClick={() => setActive(item)}
              className={`masonry-item reveal group relative block w-full overflow-hidden rounded-[1.6rem] border border-gold/15 bg-graphite text-left ${
                item.tall ? "h-[520px]" : "h-[360px]"
              }`}
            >
              <Image src={item.image} alt={item.title} fill sizes="(min-width:1024px) 33vw, (min-width:720px) 50vw, 100vw" className="object-cover transition duration-700 ease-luxury group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
              <div className="absolute inset-x-5 bottom-5">
                <span className="rounded-full border border-gold/30 bg-black/35 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-gold backdrop-blur">
                  {item.type}
                </span>
                <h3 className="mt-4 font-display text-4xl tracking-wide">{item.title}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.18em] text-white opacity-0 transition group-hover:opacity-100">
                  View Project <ArrowRight size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-black/82 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.div className="relative h-[78vh] w-full max-w-5xl overflow-hidden rounded-[1.6rem] border border-gold/25" initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} onClick={(event) => event.stopPropagation()}>
              <Image src={active.image} alt={active.title} fill sizes="90vw" className="object-cover" />
              <button className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-black/60 backdrop-blur" onClick={() => setActive(null)} aria-label="Close lightbox">
                <X size={20} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black p-6">
                <p className="text-gold">{active.type}</p>
                <h3 className="font-display text-5xl">{active.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function BeforeAfter() {
  const [value, setValue] = useState(50);
  return (
    <section className="bg-carbon py-24">
      <div className="container-lux grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div className="reveal">
          <p className="section-eyebrow">Before / After</p>
          <h2 className="mt-4 font-display text-6xl leading-none md:text-8xl">Clarity you can slide.</h2>
          <p className="mt-5 text-lg leading-8 text-muted">A tactile paint-correction preview built for the portfolio flow.</p>
        </div>
        <div className="reveal gold-border relative h-[420px] overflow-hidden rounded-[2rem]">
          <Image src="https://images.unsplash.com/photo-1617814076668-107e2197f67c?auto=format&fit=crop&w=1400&q=80" alt="Detailed car after correction" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${value}%` }}>
            <Image src="https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1400&q=80" alt="Car before paint correction" fill sizes="100vw" className="object-cover grayscale" />
          </div>
          <div className="absolute bottom-7 left-7 right-7">
            <input aria-label="Before after slider" type="range" min="5" max="95" value={value} onChange={(event) => setValue(Number(event.target.value))} className="w-full accent-gold" />
          </div>
          <div className="pointer-events-none absolute bottom-16 top-0 w-px bg-gold" style={{ left: `${value}%` }} />
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 4300);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="bg-ink py-24 md:py-32">
      <div className="container-lux">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">Reviews</p>
          <h2 className="mt-4 font-display text-6xl leading-none md:text-8xl">Trusted by owners.</h2>
        </div>
        <div className="reveal mx-auto mt-12 max-w-4xl rounded-[2rem] border border-gold/20 bg-glass-gradient p-6 shadow-2xl backdrop-blur md:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={item.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.55 }}>
              <Quote className="text-gold" size={44} />
              <div className="mt-5 flex gap-1 text-gold-light">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="mt-6 text-2xl leading-10 text-white md:text-3xl">"{item.text}"</p>
              <div className="mt-8 flex items-center gap-4">
                <Image src={item.image} alt={item.name} width={64} height={64} className="size-16 rounded-full object-cover" />
                <div>
                  <div className="font-bold text-white">{item.name}</div>
                  <div className="text-sm uppercase tracking-[0.16em] text-gold">{item.vehicle}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-3">
            <button onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)} className="grid size-11 place-items-center rounded-full border border-gold/25 bg-white/5" aria-label="Previous review">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => setIndex((index + 1) % testimonials.length)} className="grid size-11 place-items-center rounded-full border border-gold/25 bg-white/5" aria-label="Next review">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    ["20+", "Years Experience", Award],
    ["18", "Certified Specialists", BadgeCheck],
    ["9", "Premium Brands", Gem],
    ["12", "Warranty Protection", Shield]
  ] as const;

  return (
    <section className="bg-carbon py-24 md:py-32">
      <div className="container-lux">
        <div className="reveal max-w-3xl">
          <p className="section-eyebrow">Why Choose Us</p>
          <h2 className="mt-4 font-display text-6xl leading-none md:text-8xl">Built around precision.</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map(([number, label, Icon]) => (
            <div key={label} className="reveal gold-border rounded-[1.6rem] bg-graphite p-6">
              <Icon className="text-gold" size={30} />
              <Counter value={number} />
              <div className="mt-2 text-sm font-extrabold uppercase tracking-[0.18em] text-muted">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const numeric = parseInt(value, 10);
    const suffix = value.replace(String(numeric), "");
    const target = { n: 0 };
    const tween = gsap.to(target, {
      n: numeric,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 88%" },
      onUpdate: () => {
        if (ref.current) ref.current.textContent = `${Math.round(target.n)}${suffix}`;
      }
    });
    return () => {
      tween.kill();
    };
  }, [value]);
  return <div ref={ref} className="mt-10 font-display text-6xl text-gold-light">0</div>;
}

function CTA() {
  return (
    <section className="relative min-h-[620px] overflow-hidden py-28">
      <Image src={ctaImage} alt="Luxury sports car ready for detailing" fill sizes="100vw" className="parallax scale-110 object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.92),rgba(10,10,10,0.58),rgba(10,10,10,0.82))]" />
      <div className="container-lux relative z-10 flex min-h-[420px] items-center">
        <div className="reveal max-w-4xl">
          <p className="section-eyebrow">Book Your Inspection</p>
          <h2 className="mt-4 font-display text-7xl leading-[0.9] md:text-[8.5rem]">Ready to transform your vehicle?</h2>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="https://wa.me/77000000000?text=I%20want%20to%20book%20detailing">
              <MessageCircle size={18} /> WhatsApp
            </MagneticButton>
            <MagneticButton href="tel:+77000000000" variant="dark">
              <Phone size={18} /> Call Now
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "Ceramic Coating", vehicle: "", message: "" });
  const whatsapp = useMemo(() => {
    const text = `Hello Rustam Detailing.%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0AVehicle: ${form.vehicle}%0AMessage: ${form.message}`;
    return `https://wa.me/77000000000?text=${encodeURIComponent(text)}`;
  }, [form]);

  return (
    <section id="contact" className="bg-ink py-24 md:py-32">
      <div className="container-lux grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="reveal">
          <p className="section-eyebrow">Contact</p>
          <h2 className="mt-4 font-display text-6xl leading-none md:text-8xl">Let the car speak.</h2>
          <div className="mt-10 grid gap-4">
            {[
              ["Address", "Almaty, Kazakhstan"],
              ["Phone", "+7 700 000 00 00"],
              ["Instagram", "@rustam.detailing"],
              ["WhatsApp", "Fast consultation"]
            ].map(([label, text]) => (
              <div key={label} className="rounded-3xl border border-gold/15 bg-graphite p-5">
                <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold">{label}</div>
                <div className="mt-2 text-lg text-white">{text}</div>
              </div>
            ))}
          </div>
        </div>
        <form className="reveal gold-border rounded-[2rem] bg-graphite p-6 md:p-8" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Name" value={form.name} onChange={(value) => setForm({ ...form, name: value })} />
            <Field label="Phone" value={form.phone} onChange={(value) => setForm({ ...form, phone: value })} />
            <label className="grid gap-2 text-sm font-bold uppercase tracking-[0.16em] text-muted">
              Service
              <select value={form.service} onChange={(event) => setForm({ ...form, service: event.target.value })} className="h-14 rounded-2xl border border-gold/20 bg-ink px-4 text-base normal-case tracking-normal text-white outline-none focus:border-gold">
                {services.map((service) => (
                  <option key={service.title}>{service.title}</option>
                ))}
              </select>
            </label>
            <Field label="Vehicle" value={form.vehicle} onChange={(value) => setForm({ ...form, vehicle: value })} />
          </div>
          <label className="mt-5 grid gap-2 text-sm font-bold uppercase tracking-[0.16em] text-muted">
            Message
            <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} rows={5} className="rounded-2xl border border-gold/20 bg-ink p-4 text-base normal-case tracking-normal text-white outline-none focus:border-gold" />
          </label>
          <a href={whatsapp} className="mt-7 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 text-sm font-extrabold uppercase tracking-[0.16em] text-ink shadow-glow">
            Submit to WhatsApp <ArrowRight size={17} />
          </a>
        </form>
      </div>
    </section>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2 text-sm font-bold uppercase tracking-[0.16em] text-muted">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="h-14 rounded-2xl border border-gold/20 bg-ink px-4 text-base normal-case tracking-normal text-white outline-none focus:border-gold" />
    </label>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-[#060606] py-10">
      <div className="container-lux flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-display text-4xl tracking-wide">RUSTAM <span className="text-gold">DETAILING</span></div>
          <p className="mt-2 text-sm text-muted">Premium automotive protection and detailing studio.</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm font-bold uppercase tracking-[0.16em] text-muted">
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
          <a href="https://instagram.com" aria-label="Instagram" className="text-gold"><Instagram size={20} /></a>
        </div>
        <p className="text-sm text-muted">© 2026 Rustam Detailing</p>
      </div>
    </footer>
  );
}

export default function HomePage() {
  useSiteAnimations();

  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      <div className="noise" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <BeforeAfter />
        <Testimonials />
        <WhyChooseUs />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
