import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiNextdotjs, SiReact, SiSupabase, SiTailwindcss, SiTypescript } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import WhatsAppForm from "../components/WhatsAppForm";
import Reviews from "../components/Reviews";
import SEO from "../components/SEO";
import { ACCENT_THEMES, getStoredAccentTheme, setAccentTheme } from "../lib/theme";

const CV_URL = "/Aiman-Uddin-Siam-CV.pdf";

function PillButton({
  href,
  children,
  variant = "black",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "black" | "white";
  external?: boolean;
}) {
  const base =
    "inline-flex items-center gap-2.5 rounded-full py-1 pr-1 pl-4 text-[13px] font-medium transition-transform hover:-translate-y-0.5";
  const styles =
    variant === "black" ? "bg-ink text-white" : "bg-white text-ink";
  const circle =
    variant === "black" ? "bg-white text-ink" : "bg-orange text-white";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`${base} ${styles}`}
    >
      {children}
      <span className={`flex h-7 w-7 items-center justify-center rounded-full ${circle}`}>
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </a>
  );
}

function ThemeDots() {
  const [activeId, setActiveId] = useState(() => getStoredAccentTheme().id);
  return (
    <div
      className="absolute top-1/2 right-3 z-30 flex -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-line/70 bg-white/75 px-1.5 py-2.5 shadow-sm backdrop-blur-sm sm:right-4"
      role="group"
      aria-label="Theme color"
    >
      <span className="font-mono text-[8px] tracking-[0.22em] text-grey uppercase [writing-mode:vertical-rl]">
        Theme
      </span>
      {ACCENT_THEMES.map((theme) => {
        const active = theme.id === activeId;
        return (
          <button
            key={theme.id}
            type="button"
            title={`${theme.name} theme`}
            aria-label={`${theme.name} theme`}
            aria-pressed={active}
            onClick={() => {
              setAccentTheme(theme);
              setActiveId(theme.id);
            }}
            className={`h-[18px] w-[18px] rounded-full transition-transform hover:scale-110 ${
              active ? "scale-110 ring-2 ring-ink/70 ring-offset-2 ring-offset-white" : ""
            }`}
            style={{ backgroundColor: theme.accent }}
          />
        );
      })}
    </div>
  );
}

/* Counts across the 11 projects shown on this page (AviHire + selected + more). */
const stack = [
  { name: "Next.js", count: 9, Icon: SiNextdotjs },
  { name: "React", count: 10, Icon: SiReact },
  { name: "TypeScript", count: 10, Icon: SiTypescript },
  { name: "Tailwind CSS", count: 10, Icon: SiTailwindcss },
  { name: "Supabase", count: 5, Icon: SiSupabase },
];

type Work = {
  slug: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  tags: string[];
  stat: string;
  statCaption: string;
  image: string;
  demoUrl: string;
  theme: "white" | "black" | "beige";
};

/* Professional / internship work, shown separately above personal projects. */
const professionalWork: Work = {
  slug: "avihire",
  title: "AviHire",
  category: "Growthly IT internship",
  subtitle: "Aviation jobs in the US — team project (4 developers)",
  description:
    "A recruitment platform for aviation professionals in the US, built with a 4-person team during my paid internship at Growthly IT. My contribution was the job board and the employer dashboard used to track applicants.",
  tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  stat: "4",
  statCaption: "developers on the team at Growthly IT",
  image: "/projects/gallery/avihire-1.jpg",
  demoUrl: "https://avihire.co",
  theme: "black",
};

/* Featured projects (four total): JR Sportswear and FreshHire are pinned
   first, then the top projects by visitors (last 28 days) from Google Analytics
   via /api/top-projects — the same data Visimet shows. The ranking can
   change as traffic changes; FALLBACK_TOP is used until the ranking
   loads or if analytics is not configured. */
const pinnedWork: Work[] = [
  {
    slug: "jr-sportswear",
    title: "JR Sportswear",
    category: "E-commerce store",
    subtitle: "A full jersey shop with cart, orders and an admin panel",
    description:
      "A jersey shop needs more than a catalogue: customers pick a size or design their own jersey, pay cash on delivery or by bKash, and track the order, while the owner manages products and orders from an admin panel. JR Sportswear does all of that in one store, with separate admin, staff and customer accounts.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    stat: "3",
    statCaption: "roles in one store: admin, staff and customer accounts",
    image: "/projects/gallery/jr-sportswear-1.jpg",
    demoUrl: "https://jr-sportswear.vercel.app/",
    theme: "black",
  },
  {
    slug: "freshhire",
    title: "FreshHire",
    category: "Job board",
    subtitle: "Fresher-only remote jobs, worldwide",
    description:
      "Freshers waste hours filtering senior roles out of job boards. FreshHire only lists junior, intern and entry-level remote jobs, pulled from six job boards and refreshed every hour, with accounts, saved jobs, email alerts and an Easy Apply flow.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    stat: "30+",
    statCaption: "live fresher jobs, refreshed hourly",
    image: "/projects/gallery/freshhire-1.jpg",
    demoUrl: "https://freshhirehub.vercel.app/",
    theme: "white",
  },
];

const candidateWork: Record<string, Work> = {
  "visimet": {
    slug: "visimet",
    title: "Visimet",
    category: "Analytics dashboard",
    subtitle: "Your GA4 sites, users and page views in one clean view",
    description:
      "Google Analytics is powerful but slow to read. Visimet lets you sign in with Google and see only your own GA4 data in one place: top sites ranked by users, realtime visitors, page views, locations, devices and browsers, with dark mode and shareable snapshot links.",
    tags: ["Next.js", "Google Analytics API", "OAuth", "Cloudflare"],
    stat: "30s",
    statCaption: "auto-refresh, with realtime visitors as they arrive",
    image: "/projects/gallery/visimet-1.jpg",
    demoUrl: "https://visimet.pages.dev",
    theme: "beige",
  },
  "wicketline": {
    slug: "wicketline",
    title: "Wicketline",
    category: "Cricket scoring app",
    subtitle: "Live scoring and tournaments for local cricket",
    description:
      "Local tournaments are scored on paper, so points tables are worked out by hand and nobody outside the ground can follow the match. Wicketline scores ball by ball from one phone, builds fixtures and points tables, and shares a public live link. Scoring keeps working offline, and it also ships as a free Android app.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    stat: "6",
    statCaption: "tournament formats, plus a free Android app",
    image: "/projects/gallery/wicketline-1.png",
    demoUrl: "https://wicketline.vercel.app/",
    theme: "black",
  },
  "falcon-warriors": {
    slug: "falcon-warriors",
    title: "Falcon Warriors",
    category: "Tournament platform",
    subtitle: "eFootball tournaments for a gaming community",
    description:
      "An eFootball club in Chattogram needed one place for its members, fixtures, results and rankings instead of scattered chat messages. Falcon Warriors gives the club player profiles with stats, tournament brackets, points tables and a leaderboard, backed by a Supabase database.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    stat: "46+",
    statCaption: "members and 274+ matches on the live club site",
    image: "/projects/gallery/falcon-warriors-1.jpg",
    demoUrl: "https://falcon-warriors.vercel.app/",
    theme: "white",
  },
  "wavvy": {
    slug: "wavvy",
    title: "Wavvy",
    category: "Music streaming app",
    subtitle: "Trending tracks, playlists and synced lyrics",
    description:
      "A music streaming app with its own backend and admin panel. Search songs by name and artist with the Ask Wavvy finder, build playlists, follow artists, read lyrics that light up as they are sung, and resume playback where you left off.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    stat: "3",
    statCaption: "ways in: trending, artists and mood collections",
    image: "/projects/gallery/wavvy-1.jpg",
    demoUrl: "https://wavvyplay.vercel.app/",
    theme: "beige",
  },
  "cineorbit": {
    slug: "cineorbit",
    title: "CineOrbit",
    category: "Movie discovery",
    subtitle: "Movies, anime and dramas with live TMDB data",
    description:
      "Finding what to watch usually means jumping between sites. CineOrbit brings trending movies, anime and dramas together with search, trailers, ratings and links to official streaming platforms, all fed by live TMDB data.",
    tags: ["Next.js", "TypeScript", "TMDB API", "Tailwind CSS"],
    stat: "3",
    statCaption: "catalogues in one place: movies, anime and dramas",
    image: "/projects/gallery/cineorbit-1.jpg",
    demoUrl: "https://cineorbit1.vercel.app/",
    theme: "white",
  },
  "brainiacs": {
    slug: "brainiacs",
    title: "Brainiacs",
    category: "Team workspace",
    subtitle: "Boards, Kanban tasks and group chat for small teams",
    description:
      "Small teams scatter their work across chat threads and spreadsheets. Brainiacs keeps boards, Kanban tasks, members and group chat in one workspace, with realtime updates so everyone sees the same board at the same time.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    stat: "3",
    statCaption: "tools in one workspace: boards, tasks and chat",
    image: "/projects/gallery/brainiacs-1.jpg",
    demoUrl: "https://brainiacs-next.vercel.app/",
    theme: "beige",
  },
  "resumly": {
    slug: "resumly",
    title: "Resumly",
    category: "Resume builder",
    subtitle: "Templates, live preview, ATS checker and PDF export",
    description:
      "Resumly helps job seekers build a resume step by step: pick a template, fill in your details with a live preview, check the ATS score with a free checker, then download a clean PDF.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    stat: "10",
    statCaption: "resume templates, plus a free ATS checker",
    image: "/projects/gallery/resumly-1.jpg",
    demoUrl: "https://myresumly.vercel.app/",
    theme: "white",
  },
  "aimanos-pro": {
    slug: "aimanos-pro",
    title: "AimanOS Pro",
    category: "Desktop-style portfolio",
    subtitle: "A whole desktop operating system in the browser",
    description:
      "AimanOS Pro turns a portfolio into a desktop: windows, a dock, notes, a terminal and app replicas, all opening inside the page. It is a playful way to explore my work without leaving the browser.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    stat: "1",
    statCaption: "desktop, running entirely in the browser",
    image: "/projects/gallery/aimanos-1.jpg",
    demoUrl: "https://aimanos-pro.vercel.app/",
    theme: "beige",
  },
};

const FALLBACK_TOP = ["visimet", "wicketline", "falcon-warriors", "wavvy"];

function buildFeatured(topSlugs: string[]): Work[] {
  const seen = new Set(pinnedWork.map((p) => p.slug));
  const picked: Work[] = [];
  for (const slug of [...topSlugs, ...FALLBACK_TOP]) {
    if (picked.length >= 2) break;
    const item = candidateWork[slug];
    if (!item || seen.has(slug)) continue;
    seen.add(slug);
    picked.push(item);
  }
  return [...pinnedWork, ...picked];
}

const services = [
  {
    title: "Websites",
    image: "/photos/services-1.webp",
    text: "Business and portfolio websites built with React and Next.js — clear pages that load fast and read well on every screen.",
  },
  {
    title: "Web apps",
    image: "/photos/services-2.webp",
    text: "Dashboards, job boards and tools with accounts, databases and forms, using Supabase and TypeScript.",
  },
  {
    title: "Landing pages",
    image: "/photos/services-3.webp",
    text: "One focused page for a product or campaign, with a clear message and a contact or signup form that works.",
  },
  {
    title: "Bug fixing",
    image: "/photos/services-4.webp",
    text: "Layout breaks, broken forms, slow pages and small feature changes on an existing React or Next.js site.",
  },
  {
    title: "Care & support",
    image: "/photos/services-5.webp",
    text: "Updates, small changes and technical help after launch, so the site keeps working as you grow.",
  },
];


const processSteps = [
  {
    title: "Discover",
    label: "Step 1",
    text: "We talk through your goals, your pages and your budget before any code is written.",
    image: "/photos/process-1.webp",
    alt: "Discover — planning a website",
    theme: "photo",
  },
  {
    title: "Design",
    label: "Step 2",
    text: "Every layout mobile first, every page and state, reviewed with you in the browser.",
    image: "",
    alt: "",
    theme: "black",
  },
  {
    title: "Build",
    label: "Step 3",
    text: "Clean React and Next.js code, fast pages, and progress you can open and check as I go.",
    image: "",
    alt: "",
    theme: "white",
  },
  {
    title: "Launch & grow",
    label: "Step 4",
    text: "A calm launch, then updates and support so the site keeps up as you grow.",
    image: "/photos/process-4.webp",
    alt: "Launch and grow — site live on laptop and phone",
    theme: "photo",
  },
] as const;

const faqs = [
  {
    q: "How do I get started?",
    a: "Write to me with a few lines about your project — what the site is for, what pages you need, and any examples you like. I will reply by email or WhatsApp with honest next steps and a price before any work starts.",
  },
  {
    q: "Do you work remotely?",
    a: "Yes. I am based in Chattogram, Bangladesh and work remotely with clients and teams anywhere. I am also open to a remote junior developer role.",
  },
  {
    q: "What do you build with?",
    a: "Mostly React, Next.js, TypeScript and Tailwind CSS, with Supabase or Node.js when a site needs accounts or a database. I can also help with basic WordPress sites.",
  },
  {
    q: "How long does a website take?",
    a: "It depends on the size. A landing page is usually a matter of days; a multi-page business site or a small web app takes longer. I will give you a clear timeline before we start, and share progress as I build.",
  },
  {
    q: "What about revisions and support?",
    a: "You review the site as it takes shape, and I fix what does not match what we agreed. After launch I can stay on for updates, small changes and technical help.",
  },
];


/* Professional row slider: auto-advances every 2s with a smooth slide,
   loops back to the start, pauses on hover / touch / drag / focus and
   resumes after. Manual swipe, drag and prev/next controls all work.
   Auto-play is off when the user prefers reduced motion. */
function ProfessionalSlider({ children }: { children: React.ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<number | undefined>(undefined);
  const dragRef = useRef<{ startX: number; startScroll: number; moved: boolean } | null>(null);

  const slides = () =>
    Array.from(trackRef.current?.children ?? []) as HTMLElement[];

  const goTo = (i: number, smooth = true) => {
    const track = trackRef.current;
    const items = slides();
    if (!track || items.length === 0) return;
    const next = ((i % items.length) + items.length) % items.length;
    setIndex(next);
    track.scrollTo({
      left: items[next].offsetLeft - track.offsetLeft,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  const pause = () => {
    pausedRef.current = true;
    window.clearTimeout(resumeTimer.current);
  };
  const resumeSoon = (delay = 4000) => {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, delay);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (pausedRef.current || document.hidden) return;
      setIndex((cur) => {
        const items = slides();
        const track = trackRef.current;
        if (!track || items.length === 0) return cur;
        const next = (cur + 1) % items.length;
        track.scrollTo({
          left: items[next].offsetLeft - track.offsetLeft,
          behavior: "smooth",
        });
        return next;
      });
    }, 2000);
    return () => window.clearInterval(id);
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const items = slides();
    let nearest = 0;
    let best = Infinity;
    items.forEach((el, i) => {
      const d = Math.abs(el.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (d < best) { best = d; nearest = i; }
    });
    setIndex(nearest);
  };

  const count = Array.isArray(children) ? children.length : 1;

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          aria-label="Previous professional project"
          onClick={() => { pause(); goTo(index - 1); resumeSoon(); }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next professional project"
          onClick={() => { pause(); goTo(index + 1); resumeSoon(); }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition-transform hover:-translate-y-0.5"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <div
        ref={trackRef}
        onScroll={onScroll}
        onMouseEnter={pause}
        onMouseLeave={() => resumeSoon(1200)}
        onTouchStart={pause}
        onTouchEnd={() => resumeSoon()}
        onFocus={pause}
        onBlur={() => resumeSoon(1200)}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          dragRef.current = { startX: e.clientX, startScroll: trackRef.current?.scrollLeft ?? 0, moved: false };
          pause();
        }}
        onPointerMove={(e) => {
          const drag = dragRef.current;
          const track = trackRef.current;
          if (!drag || !track) return;
          const dx = e.clientX - drag.startX;
          if (Math.abs(dx) > 4) drag.moved = true;
          track.scrollLeft = drag.startScroll - dx;
        }}
        onPointerUp={() => { dragRef.current = null; resumeSoon(); }}
        onPointerCancel={() => { dragRef.current = null; resumeSoon(); }}
        className="flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mt-1 flex justify-center gap-2" role="tablist" aria-label="Professional projects">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={index === i}
            aria-label={`Show professional project ${i + 1}`}
            onClick={() => { pause(); goTo(i); resumeSoon(); }}
            className={`h-2 rounded-full transition-all duration-500 ${index === i ? "w-8 bg-orange" : "w-2 bg-ink/25"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [work, setWork] = useState<Work[]>(() => buildFeatured(FALLBACK_TOP));
  useEffect(() => {
    let live = true;
    fetch("/api/top-projects")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (live && Array.isArray(d?.top)) setWork(buildFeatured(d.top));
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [processPaused, setProcessPaused] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Hero entrance + cartoon mouse parallax (reference-style)
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-letter", { yPercent: 112, duration: 1.25, stagger: 0.06 }, 0)
        .from(".hero-tag", { opacity: 0, duration: 0.9 }, 0.5)
        .to(".hero-tag", { opacity: 0.8, duration: 0.4 }, 0.9)
        .from(
          ".hero-cartoon",
          { yPercent: 68, opacity: 0, scale: 1.12, duration: 1.35 },
          0.25,
        )
        .from(".hero-panel", { x: 90, opacity: 0, duration: 1.1 }, 0.35)
        .from(".hero-avatar", { y: -16, opacity: 0, duration: 0.8 }, 0.4)
        .from(".hero-bottom > *", { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.7);
    }, root);

    // Mouse parallax on cartoon (desktop / fine pointer only)
    let raf = 0;
    let targetX = 0;
    let currentX = 0;
    let lastT = 0;
    const wrap = root.querySelector<HTMLElement>(".hero-cartoon-wrap");
    const fine = window.matchMedia("(pointer: fine)").matches;
    const loop = (now: number) => {
      raf = 0;
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 1 / 60;
      lastT = now;
      // ~0.12/frame at 60fps, dt-corrected — tracks the head-turn follow
      currentX += (targetX - currentX) * (1 - Math.exp(-dt * 7.7));
      if (Math.abs(targetX - currentX) < 0.01) currentX = targetX;
      if (wrap) wrap.style.transform = `translateX(${currentX.toFixed(2)}px)`;
      if (currentX !== targetX) raf = requestAnimationFrame(loop);
      else lastT = 0;
    };
    const onMove = (e: MouseEvent) => {
      targetX = ((e.clientX / window.innerWidth) - 0.5) * 10; // ±5px
      if (!raf) raf = requestAnimationFrame(loop);
    };
    if (fine && wrap) {
      window.addEventListener("mousemove", onMove, { passive: true });
    }
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Head-turn frame sequence (reference-style canvas).
  // Desktop/laptop (fine pointer): scrubbed by cursor X.
  // Mobile/tablet (coarse pointer): scrubbed by SCROLL through the hero
  // (user request 2026-12-09) — no auto-sweep.
  // User's own 61-frame subtle head-turn sequence, deduped to 26 unique
  // frames. Fast dt-corrected follow (~0.14/frame at 60fps, user asked
  // faster+smoother 2026-12-08), fractional crossfade drawn every rAF,
  // frames pre-decoded so scrubbing never stalls on WebP decode,
  // DPR-aware canvas, scrub enabled only after every frame has loaded
  // (rest frame draws immediately).
  useEffect(() => {
    const root = heroRef.current;
    const canvas = root?.querySelector<HTMLCanvasElement>(".hero-turn");
    if (!root || !canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;
    // Subtle turn, scrub the full range: cursor left edge = frame 0,
    // right edge = frame 25, centre/rest = 13 (middle, looking up-right).
    const MIN_POS = 0;
    const MAX_POS = 25;
    const REST = 13;
    const STEP = 1;
    const COUNT = 26;
    const REST_IDX = 13;
    const frames: (HTMLImageElement | null)[] = Array(COUNT).fill(null);
    let cur = REST;
    let target = REST;
    let lastU: number | null = null; // last cursor position before frames ready
    let ready = false; // all frames loaded -> scrub enabled
    let raf = 0;
    let lastT = 0;
    let visible = true;
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let lastDrawn = Number.NaN;
    // Canvas backing store follows layout size x devicePixelRatio (cap 2)
    const fit = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = Math.round(w * dpr);
      const H = Math.round(h * dpr);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      // Resizing resets context state — set smoothing once here, not per draw
      ctx2d.imageSmoothingEnabled = true;
      ctx2d.imageSmoothingQuality = "high";
      lastDrawn = Number.NaN;
      draw(cur);
    };

    const draw = (pos: number) => {
      if (Math.abs(pos - lastDrawn) < 0.0001) return;
      const s = Math.max(
        0,
        Math.min(COUNT - 1, (pos - MIN_POS) / STEP),
      );
      let a = Math.floor(s);
      while (a > 0 && !frames[a]?.complete) a--;
      let b = Math.min(COUNT - 1, a + 1);
      while (b < COUNT - 1 && !frames[b]?.complete) b++;
      const imgA = frames[a];
      if (!imgA?.complete || !imgA.naturalWidth) return;
      lastDrawn = pos;
      const frac = b > a ? Math.min(1, Math.max(0, (s - a) / (b - a))) : 0;
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      ctx2d.globalAlpha = 1;
      ctx2d.drawImage(imgA, 0, 0, canvas.width, canvas.height);
      const imgB = frames[b];
      if (frac > 0.001 && imgB?.complete && imgB.naturalWidth) {
        ctx2d.globalAlpha = frac;
        ctx2d.drawImage(imgB, 0, 0, canvas.width, canvas.height);
        ctx2d.globalAlpha = 1;
      }
    };

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        if (frames[i]) return resolve();
        const img = new Image();
        img.decoding = "async";
        img.fetchPriority = i === REST_IDX ? "high" : "low";
        img.onload = () => {
          // Pre-decode off the animation path: first draw of each frame
          // then never stalls a rAF tick on WebP decoding.
          img
            .decode()
            .catch(() => {})
            .then(() => {
              if (!disposed) {
                lastDrawn = Number.NaN;
                draw(cur);
              }
              resolve();
            });
        };
        img.onerror = () => resolve();
        img.src = `/photos/turn/${String(i).padStart(2, "0")}.webp`;
        frames[i] = img;
      });

    const applyU = (u: number) => {
      target =
        u < 0.5
          ? MIN_POS + u * 2 * (REST - MIN_POS)
          : REST + (u - 0.5) * 2 * (MAX_POS - REST);
    };

    // Mobile/tablet: scroll progress through the hero drives the turn.
    // Hero top at viewport top = head left (u 0); scrolled ~85% of the
    // orange panel height = head right (u 1). Scrolling back up reverses
    // it. Denominator uses the orange panel (not the whole section, which
    // includes the cream panel below on mobile) so the full turn plays
    // while the cartoon is still on screen.
    const panel = root.querySelector<HTMLElement>(".hero-orange");
    const scrollU = () => {
      const rect = (panel ?? root).getBoundingClientRect();
      if (!rect.height) return 0;
      return Math.max(0, Math.min(1, -rect.top / (rect.height * 0.85)));
    };
    const onScroll = () => {
      if (!ready) return;
      applyU(scrollU());
      kick();
    };

    const tick = (now: number) => {
      raf = 0;
      if (disposed) return;
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 1 / 60;
      lastT = now;
      // Fast, smooth follow: rate 9/s = ~0.14 per frame at 60fps
      // (was 3.4/s ≈ 0.055 — felt slow/laggy), dt-corrected so 120Hz
      // displays ease at the same rate instead of twice as fast.
      // Fractional position crossfades adjacent frames in draw(), so
      // the quicker follow still has no visible frame steps.
      const k = 1 - Math.exp(-dt * 9);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      draw(cur);
      if (visible && ready && cur !== target) {
        raf = requestAnimationFrame(tick);
      } else {
        lastT = 0;
      }
    };
    const kick = () => {
      if (!raf && visible && ready) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) kick();
      },
      { threshold: 0.05 },
    );
    io.observe(root);

    const ro =
      "ResizeObserver" in window ? new ResizeObserver(fit) : null;
    ro?.observe(canvas);
    fit();

    // Rest frame first (draws immediately), then preload the whole reachable
    // range; scrub/sweep only start once every frame is in.
    load(REST_IDX).then(async () => {
      draw(REST);
      if (reduced) return;
      await Promise.all(
        Array.from({ length: COUNT }, (_, i) => i)
          .filter((i) => i !== REST_IDX)
          .map(load),
      );
      if (disposed) return;
      ready = true;
      if (fine && lastU !== null) applyU(lastU);
      if (!fine) {
        // Start exactly at the current scroll position (no sweep-in from
        // rest on load / scroll restoration), then follow scrolling.
        applyU(scrollU());
        cur = target;
        lastDrawn = Number.NaN;
        draw(cur);
      }
      kick();
    });

    // Cursor X -> frame position: left edge = MIN_POS, centre = rest, right = MAX_POS
    const onPointer = (e: PointerEvent) => {
      const u = Math.max(0, Math.min(1, e.clientX / window.innerWidth));
      lastU = u;
      if (!ready) return;
      applyU(u);
      kick();
    };
    const onLeave = () => {
      lastU = null;
      if (!ready) return;
      target = REST;
      kick();
    };
    if (fine && !reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    if (!fine && !reduced) {
      // Coarse pointer (mobile/tablet): scroll drives the head-turn.
      // Lenis uses native scrolling, so window scroll events still fire.
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }

    return () => {
      disposed = true;
      io.disconnect();
      ro?.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll fade-rise reveals, work-card stacking + count-up stats
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Count-up orange stats, once
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count || 0);
        if (!Number.isFinite(end)) return;
        const suffix = el.dataset.suffix || "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.v)}${suffix}`;
          },
        });
      });

      // Card stacking: previous card scales to .93 and dims as next covers it
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".work-card");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.93,
            transformOrigin: "center top",
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top bottom",
              end: "top top+=40",
              scrub: true,
            },
          });
          const dim = card.querySelector(".work-dim");
          if (dim) {
            gsap.to(dim, {
              opacity: 0.55,
              ease: "none",
              scrollTrigger: {
                trigger: next,
                start: "top bottom",
                end: "top top+=40",
                scrub: true,
              },
            });
          }
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // Statement image trail (desktop fine-pointer only, reduced-motion off)
  useEffect(() => {
    const section = statementRef.current;
    const layer = trailRef.current;
    if (!section || !layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return;
    const images = work.map((w) => w.image);
    images.forEach((src) => { const im = new Image(); im.src = src; });
    let lastX = -9999;
    let lastY = -9999;
    let idx = 0;
    const onMove = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 110) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (layer.childElementCount > 12) layer.firstElementChild?.remove();
      const rect = section.getBoundingClientRect();
      const img = document.createElement("img");
      img.src = images[idx++ % images.length];
      img.alt = "";
      img.className =
        "pointer-events-none absolute w-44 rounded-xl object-cover shadow-2xl aspect-[16/10]";
      img.style.left = `${e.clientX - rect.left - 88}px`;
      img.style.top = `${e.clientY - rect.top - 66}px`;
      layer.appendChild(img);
      const rot = gsap.utils.random(-8, 8);
      gsap.timeline({ onComplete: () => img.remove() })
        .fromTo(img, { scale: 0.6, rotation: rot, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "expo.out" })
        .to(img, { opacity: 0, y: 40, duration: 0.7, ease: "expo.out" }, "+=0.15");
    };
    section.addEventListener("pointermove", onMove);
    return () => {
      section.removeEventListener("pointermove", onMove);
      layer.replaceChildren();
    };
  }, []);

  // Services floating preview: lerp .14 follow, tilt from velocity (desktop)
  useEffect(() => {
    const section = servicesRef.current;
    const preview = previewRef.current;
    if (!section || !preview) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, shown = false;
    const onMove = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-service-row]")) {
        preview.style.opacity = "0";
        shown = false;
        return;
      }
      const rect = section.getBoundingClientRect();
      tx = e.clientX - rect.left + 28;
      ty = e.clientY - rect.top - 80;
      if (!shown) { x = tx; y = ty; shown = true; }
      preview.style.opacity = "1";
    };
    const onLeave = () => { preview.style.opacity = "0"; shown = false; };
    const loop = () => {
      const dx = tx - x;
      x += dx * 0.14;
      y += (ty - y) * 0.14;
      const tilt = Math.max(-8, Math.min(8, dx * 0.08));
      preview.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Process auto-rotate every 4.2s with progress bar (paused on hover/focus)
  useEffect(() => {
    if (processPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bar = progressRef.current;
    const tween = bar
      ? gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 4.2, ease: "none" })
      : null;
    const timer = window.setTimeout(
      () => setActiveStep((v) => (v + 1) % processSteps.length),
      4200,
    );
    return () => {
      window.clearTimeout(timer);
      tween?.kill();
    };
  }, [activeStep, processPaused]);


  return (
    <div ref={pageRef} className="mx-auto w-full max-w-[1440px] px-2.5 sm:px-3.5">
      <SEO title="Junior Full-Stack Developer" name="Aiman Uddin Siam" description="Aiman Uddin Siam — junior full-stack developer in Chattogram, Bangladesh. I build fast, modern websites and web apps with React, Next.js and TypeScript. See my work, services and how to hire me." />

      {/* ---------- HERO ---------- */}
      <section ref={heroRef} className="pt-2.5 sm:pt-3">
        <div className="hero-orange grid overflow-hidden rounded-[24px] lg:grid-cols-[1fr_352px]">
          {/* Left: giant name + cartoon */}
          <div className="relative min-h-[640px] overflow-hidden sm:min-h-[600px] lg:min-h-[664px]">
            <div className="hero-avatar absolute top-5 left-5 z-20 flex items-center gap-2 sm:left-6">
              <img
                src="/photos/suit.jpg"
                alt="Aiman Uddin Siam"
                className="h-8 w-8 rounded-full border-2 border-white/70 object-cover"
              />
              <span className="text-[15px] font-bold tracking-tight text-white">Aiman</span>
            </div>

            <span className="hero-tag absolute top-[76px] left-6 z-10 font-mono text-[11px] text-white sm:left-7">
              {"<h1>"}
            </span>
            <h1
              aria-label="Aiman"
              className="font-display absolute top-[92px] left-4 z-0 flex text-[34vw] leading-[0.82] font-extrabold tracking-[-0.01em] text-white uppercase select-none sm:left-5 sm:text-[30vw] lg:top-[96px] lg:text-[clamp(300px,27.5vw,392px)]"
            >
              {"AIMAN".split("").map((ch, i) => (
                <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.06em]">
                  <span className="hero-letter inline-block">{ch}</span>
                </span>
              ))}
            </h1>
            <span className="hero-tag absolute top-[52%] right-3 z-10 hidden font-mono text-[11px] text-white sm:block lg:top-[348px] lg:right-2">
              {"</h1>"}
            </span>

            <div className="hero-cartoon-wrap absolute right-[-12%] bottom-40 z-10 h-[54%] will-change-transform sm:right-[1%] sm:bottom-0 sm:h-[80%] lg:right-[1.5%] lg:h-[93%]">
              <canvas
                width={535}
                height={480}
                role="img"
                aria-label="Cartoon portrait of Aiman Uddin Siam, turning his head as you move the cursor or scroll"
                className="hero-cartoon hero-turn aspect-[535/480] h-full [mask-image:linear-gradient(to_bottom,black_92%,transparent_100%)]"
              />
            </div>

            <div className="hero-bottom absolute bottom-5 left-5 z-20 max-w-[270px] sm:left-7">
              <p className="font-mono text-[10px] tracking-[0.22em] text-white uppercase">— Junior full-stack developer</p>
              <div className="mt-3 flex flex-wrap items-center gap-3.5">
                <PillButton href="#work" variant="white">
                  View my work
                </PillButton>
                <a
                  href="#contact"
                  className="text-[13px] font-medium text-white underline underline-offset-4 hover:no-underline"
                >
                  Get in touch
                </a>
              </div>
              <p className="mt-4 text-[13px] leading-snug text-white/90">
                Live projects shipped: a job board, a movie site and a
                tournament platform.
              </p>
            </div>
          </div>

          {/* Right: cream panel */}
          <div className="hero-panel relative m-2.5 flex flex-col rounded-[20px] bg-cream-light p-6 pr-12 sm:pr-14 lg:m-3 lg:ml-0 lg:p-7 lg:pr-14">
            <ThemeDots />
            <nav className="flex items-center justify-end gap-6 text-[13px] font-medium">
              <Link to="/projects" className="hover:text-orange">Work</Link>
              <Link to="/about" className="hover:text-orange">About</Link>
              <Link to="/services" className="hover:text-orange">Services</Link>
              <Link to="/contact" className="hover:text-orange">Contact</Link>
            </nav>

            <p className="mt-9 text-[1.42rem] leading-[1.18] font-semibold tracking-tight">
              Hi, I&apos;m <span className="text-orange">Aiman</span>. I build{" "}
              <span className="text-orange">fast, modern</span> websites with
              React and Next.js.
            </p>

            <ul className="mt-6 space-y-2.5 font-mono text-[10px] tracking-[0.18em] text-ink/80 uppercase">
              <li>— Clean, readable code</li>
              <li>— Responsive on every screen</li>
              <li>— Fast loading pages</li>
            </ul>

            <div className="mt-auto pt-16">
              <p className="font-mono text-[10px] tracking-[0.22em] text-grey uppercase">Résumé</p>
              <div className="mt-2.5 rounded-2xl bg-beige/70 p-4">
                <p className="text-[15px] font-bold tracking-tight">Aiman Uddin Siam</p>
                <p className="mt-0.5 text-[12px] tracking-tight whitespace-nowrap text-grey">
                  Junior Full-Stack Developer · Chattogram
                </p>
                <a
                  href={CV_URL}
                  download
                  className="mt-3.5 flex items-center justify-between rounded-full bg-ink py-1 pr-1 pl-4 text-[13px] font-medium text-white transition-transform hover:-translate-y-0.5"
                >
                  Download CV
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-orange-dark uppercase">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 animate-[breathe_2.4s_ease-in-out_infinite] rounded-full bg-green-600" />
                </span>
                Available for work
              </p>
              <p className="mt-1.5 text-sm text-grey">Remote, worldwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STATEMENT ---------- */}
      <section ref={statementRef} className="relative px-2 pt-20 sm:px-4 sm:pt-28">
        <div ref={trailRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden lg:block" />
        {/* Headline sits ABOVE the trail layer (z-20) with exclusion blend,
            like the reference: white text inverts over cream (near-black)
            and over trail images, staying readable. The grey line uses a
            mid-grey source (#8a8a8a) which exclusion renders as medium
            grey (~#767676) on the cream background. */}
        <h2 data-reveal className="relative z-30 max-w-6xl text-[2.75rem] leading-[1.0] font-bold tracking-[-0.04em] text-white mix-blend-exclusion sm:text-6xl lg:text-[76px]">
          Your website is the first meeting with most of your customers.{" "}
          <span className="text-[#8a8a8a]">I make sure it goes well.</span>
        </h2>

        <div data-reveal className="relative z-30 mt-12 flex flex-wrap gap-2.5">
          {stack.map(({ name, count, Icon }) => (
            <span
              key={name}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="font-bold tracking-tight">{name}</span>
              <span className="font-mono text-[11px] text-grey">
                {count} <span className="italic">live</span>
              </span>
            </span>
          ))}
        </div>

        {/* 3 columns also exclusion-blended (white text) above the trail,
            so trail images invert the text instead of covering it.
            Source colors calibrated for exclusion on cream: white ->
            near-black headings, #d9d9d9 -> dark grey body, #191e29 ->
            hairline dividers, link hover #0094ff -> orange. */}
        <div className="relative z-30 mt-16 grid gap-10 border-t border-[#191e29] pt-10 text-white mix-blend-exclusion md:grid-cols-3 md:gap-0">
          {[
            {
              title: "What I do",
              body: "Websites and web apps built with React, Next.js and TypeScript — from a single landing page to a full job board with accounts and a database.",
            },
            {
              title: "Who it's for",
              body: "Small businesses, founders and creators who need a site that looks professional and works properly — and teams hiring a remote junior developer.",
            },
            {
              title: "What you get",
              body: "A site that loads fast, reads clearly on every screen and is easy to update.",
              link: true,
            },
          ].map((col, i) => (
            <div
              key={col.title}
              data-reveal
              className={i === 0 ? "md:pr-10" : i === 1 ? "md:border-l md:border-[#191e29] md:px-10" : "md:border-l md:border-[#191e29] md:pl-10"}
            >
              <h3 className="text-base font-bold tracking-tight">{col.title}</h3>
              <p className="mt-3 leading-relaxed text-[#d9d9d9]">
                {col.body}{" "}
                {col.link && (
                  <Link to="/about" className="font-medium text-white underline underline-offset-4 hover:text-[#0094ff]">
                    About me
                  </Link>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* ---------- PROFESSIONAL EXPERIENCE ---------- */}
      <section id="experience" className="scroll-mt-6 px-2 pt-24 sm:px-4 sm:pt-32">
        <p data-reveal className="mono-label text-orange-dark">— Professional experience</p>
        <h2 data-reveal className="mt-3 text-5xl font-bold tracking-[-0.04em] sm:text-6xl lg:text-[64px]">
          Professional work
        </h2>
        <p data-reveal className="mt-4 max-w-xl leading-relaxed text-ink/80">
          Paid internship at Growthly IT (Aug 2025 – Jan 2026) in a 4-person
          team, and paid client work. Kept separate from my personal projects
          below — scroll sideways for both.
        </p>
        <div className="mt-10">
        <ProfessionalSlider>
        <article className="relative grid min-w-[88%] snap-start overflow-hidden rounded-3xl border border-ink bg-ink p-2 text-white sm:min-w-[80%] lg:min-w-[76%] lg:grid-cols-[42%_58%]">
          <div className="flex flex-col px-5 py-7 sm:px-8 sm:py-9 lg:pr-10">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-white/60">Growthly IT · Remote</span>
              <span className="text-white/60">{professionalWork.category}</span>
            </div>
            <h3 className="mt-12 text-5xl leading-[0.95] font-bold tracking-[-0.04em] sm:text-6xl">
              {professionalWork.title}
            </h3>
            <p className="mt-3 font-mono text-[13px] text-white/60">{professionalWork.subtitle}</p>
            <p className="mt-5 max-w-md leading-relaxed text-white/85">{professionalWork.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {professionalWork.tags.map((t) => (
                <span key={t} className="rounded-full border border-white/25 px-3.5 py-1.5 text-[13px]">
                  {t}
                </span>
              ))}
            </div>
            <a
              href="/internship-certificate.pdf"
              target="_blank"
              rel="noreferrer"
              className="group mt-8 flex items-center gap-4 rounded-2xl border border-white/15 p-3 transition-colors hover:border-white/40"
            >
              <img
                src="/internship-certificate.jpg"
                alt="Growthly IT internship certificate"
                loading="lazy"
                className="h-16 w-24 shrink-0 rounded-lg object-cover object-top"
              />
              <span>
                <span className="block text-sm font-medium">Internship certificate</span>
                <span className="mt-0.5 block font-mono text-xs text-white/60">
                  Growthly IT · Web Developer Intern · view / download PDF
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="mt-12 flex flex-wrap items-end justify-between gap-5 border-t border-white/15 pt-6 lg:mt-auto">
              <div>
                <p className="text-5xl leading-none font-bold tracking-[-0.03em] text-orange">
                  {professionalWork.stat}
                </p>
                <p className="mt-2 max-w-[220px] font-mono text-xs leading-relaxed text-white/60">
                  {professionalWork.statCaption}
                </p>
              </div>
              <PillButton href={professionalWork.demoUrl} variant="white" external>
                View live site
              </PillButton>
            </div>
          </div>
          <Link
            to={`/projects/${professionalWork.slug}`}
            aria-label={`${professionalWork.title} case study`}
            data-cursor-label="View project"
            className="group relative block self-center overflow-hidden rounded-[18px]"
          >
            <img
              src={professionalWork.image}
              alt={`${professionalWork.title} screenshot`}
              loading="eager"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Link>
        </article>
        <article className="relative grid min-w-[88%] snap-start overflow-hidden rounded-3xl border border-line bg-beige p-2 text-ink sm:min-w-[80%] lg:min-w-[76%] lg:grid-cols-[42%_58%]">
          <div className="flex flex-col px-5 py-7 sm:px-8 sm:py-9 lg:pr-10">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-grey">Paid client project</span>
              <span className="text-grey">Bakery management system</span>
            </div>
            <h3 className="mt-12 text-5xl leading-[0.95] font-bold tracking-[-0.04em] sm:text-6xl">
              Mahi Bakery
            </h3>
            <p className="mt-3 font-mono text-[13px] text-grey">
              Daily sales, salesman orders and stock for a real bakery
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-ink/80">
              A working bakery needed its daily sale, salesman orders, items and
              ingredients tracked in one place instead of paper notebooks. I built
              the full system — dashboard, daily expense and usage records, and
              separate private workspaces for each user — and it runs the shop's
              real data every day.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["React", "Node.js", "Express", "MongoDB"].map((t) => (
                <span key={t} className="rounded-full border border-ink/20 px-3.5 py-1.5 text-[13px]">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-12 flex flex-wrap items-end justify-between gap-5 border-t border-ink/10 pt-6 lg:mt-auto">
              <div>
                <p className="text-5xl leading-none font-bold tracking-[-0.03em] text-orange">
                  ৳15,000
                </p>
                <p className="mt-2 max-w-[220px] font-mono text-xs leading-relaxed text-grey">
                  project budget · paid client work
                </p>
              </div>
              <PillButton href="https://mahi-bakery-frontend.vercel.app/" variant="black" external>
                View live site
              </PillButton>
            </div>
          </div>
          <a
            href="https://mahi-bakery-frontend.vercel.app/"
            target="_blank"
            rel="noreferrer"
            aria-label="Mahi Bakery live site"
            data-cursor-label="View project"
            className="group relative block self-center overflow-hidden rounded-[18px]"
          >
            <img
              src="/projects/gallery/mahi-bakery-1.jpg"
              alt="Mahi Bakery laptop and mobile mockup"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </a>
        </article>
        </ProfessionalSlider>
        </div>
      </section>

      {/* ---------- SELECTED WORK ---------- */}
      <section id="work" className="scroll-mt-6 px-2 pt-24 sm:px-4 sm:pt-32">
        <h2 data-reveal className="text-5xl font-bold tracking-[-0.04em] sm:text-6xl lg:text-[64px]">
          Selected work
          <sup className="ml-2 align-super font-mono text-base font-normal tracking-normal text-grey">
            ({work.length})
          </sup>
        </h2>

        <div className="mt-10 space-y-5">
          {work.map((p, i) => {
            const dark = p.theme === "black";
            const cardBg =
              p.theme === "black"
                ? "bg-ink text-white border-ink"
                : p.theme === "beige"
                  ? "bg-beige text-ink border-line"
                  : "bg-white text-ink border-line";
            const statNum = parseInt(p.stat, 10);
            const statSuffix = p.stat.replace(/[0-9]/g, "");
            return (
              <article
                key={p.slug}
                className={`work-card relative grid overflow-hidden rounded-3xl border p-2 lg:sticky lg:top-4 lg:grid-cols-[42%_58%] ${cardBg}`}
                style={{ zIndex: i + 1 }}
              >
                <div className="flex flex-col px-5 py-7 sm:px-8 sm:py-9 lg:pr-10">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={dark ? "text-white/60" : "text-grey"}>
                      {String(i + 1).padStart(2, "0")} / {String(work.length).padStart(2, "0")}
                    </span>
                    <span className={dark ? "text-white/60" : "text-grey"}>{p.category}</span>
                  </div>

                  <h3 className="mt-12 text-5xl leading-[0.95] font-bold tracking-[-0.04em] sm:text-6xl">
                    {p.title}
                  </h3>
                  <p className={`mt-3 font-mono text-[13px] ${dark ? "text-white/60" : "text-grey"}`}>
                    {p.subtitle}
                  </p>
                  <p className={`mt-5 max-w-md leading-relaxed ${dark ? "text-white/85" : "text-ink/80"}`}>
                    {p.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className={`rounded-full border px-3.5 py-1.5 text-[13px] ${
                          dark ? "border-white/25" : "border-ink/20"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`mt-12 flex flex-wrap items-end justify-between gap-5 border-t pt-6 lg:mt-auto lg:pt-6 ${
                      dark ? "border-white/15" : "border-ink/10"
                    }`}
                  >
                    <div>
                      <p
                        {...(Number.isFinite(statNum)
                          ? { "data-count": statNum, "data-suffix": statSuffix }
                          : {})}
                        className="text-5xl leading-none font-bold tracking-[-0.03em] text-orange"
                      >
                        {p.stat}
                      </p>
                      <p className={`mt-2 max-w-[220px] font-mono text-xs leading-relaxed ${dark ? "text-white/60" : "text-grey"}`}>
                        {p.statCaption}
                      </p>
                    </div>
                    <PillButton href={p.demoUrl} variant={dark ? "white" : "black"} external>
                      View live site
                    </PillButton>
                  </div>
                </div>

                <Link
                  to={`/projects/${p.slug}`}
                  aria-label={`${p.title} case study`}
                  data-cursor-label="View project"
                  className="group relative block self-center overflow-hidden rounded-[18px]"
                >
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    loading="eager"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div aria-hidden="true" className="work-dim pointer-events-none absolute inset-0 z-20 rounded-3xl bg-black opacity-0" />
              </article>
            );
          })}
        </div>


        <div data-reveal className="mt-12 flex justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-base font-medium underline underline-offset-4 hover:text-orange"
          >
            View all projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Reviews />

      {/* ---------- SERVICES ---------- */}
      <section id="services" ref={servicesRef} className="relative scroll-mt-6 px-2 pt-24 sm:px-4 sm:pt-32">
        <h2 data-reveal className="text-5xl font-bold tracking-[-0.04em] sm:text-6xl lg:text-[64px]">
          Five things I do well
        </h2>

        {/* Floating cursor preview (desktop) */}
        <div
          ref={previewRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-30 hidden w-60 overflow-hidden rounded-2xl opacity-0 shadow-2xl transition-opacity duration-300 will-change-transform lg:block"
        >
          <img
            src={services[activeService].image}
            alt=""
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
          <div>
            {services.map((s, i) => (
              <button
                key={s.title}
                type="button"
                data-reveal
                data-service-row
                onMouseEnter={() => setActiveService(i)}
                onFocus={() => setActiveService(i)}
                onClick={() => setActiveService(i)}
                aria-pressed={activeService === i}
                className="group relative grid w-full grid-cols-[2.5rem_1fr] items-baseline gap-3 overflow-hidden border-t border-line py-7 text-left last:border-b sm:grid-cols-[3rem_1.15fr_1fr] sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 origin-left bg-white transition-transform duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    activeService === i ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
                <span className="relative z-10 pl-2 font-mono text-xs text-grey">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`relative z-10 text-4xl leading-none font-bold tracking-[-0.04em] transition-transform duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-[56px] ${
                    activeService === i ? "translate-x-2" : "group-hover:translate-x-2"
                  }`}
                >
                  {s.title}
                </span>
                <span className="relative z-10 col-start-2 leading-relaxed text-ink/75 sm:col-start-3 sm:pr-4">
                  {s.text}
                </span>
              </button>
            ))}
          </div>

          <div data-reveal className="relative min-h-[420px] overflow-hidden rounded-3xl bg-[#e8b4a6] lg:sticky lg:top-4 lg:self-start lg:min-h-[560px]">
            {services.map((s, i) => (
              <img
                key={s.title}
                src={s.image}
                alt={i === activeService ? s.title : ""}
                loading="eager"
                className={`absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] rounded-2xl object-contain shadow-lg transition-all duration-700 ease-out ${
                  i === activeService
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-4 opacity-0"
                }`}
              />
            ))}
            <span className="absolute bottom-6 left-6 z-10 rounded-full bg-white px-3.5 py-1.5 font-mono text-xs">
              {String(activeService + 1).padStart(2, "0")} / 05
            </span>
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="px-2 pt-24 sm:px-4 sm:pt-32">
        <h2 data-reveal className="text-5xl font-bold tracking-[-0.04em] sm:text-6xl lg:text-[64px]">
          How I work, first message to launch
        </h2>

        <div
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5"
          onMouseEnter={() => setProcessPaused(true)}
          onMouseLeave={() => setProcessPaused(false)}
          onFocus={() => setProcessPaused(true)}
          onBlur={() => setProcessPaused(false)}
        >
          {processSteps.map((step, i) => {
            const active = activeStep === i;
            const wide = i === 0 || i === 3;
            const photo = step.theme === "photo";
            const dark = step.theme === "black" || photo;
            return (
              <button
                key={step.title}
                type="button"
                data-reveal
                onMouseEnter={() => setActiveStep(i)}
                onClick={() => setActiveStep(i)}
                aria-pressed={active}
                className={`relative min-h-[320px] overflow-hidden rounded-3xl text-left transition-all duration-500 ease-out sm:min-h-[360px] ${
                  wide ? "lg:col-span-3" : "lg:col-span-2"
                } ${step.theme === "black" ? "bg-ink text-white" : step.theme === "white" ? "bg-white text-ink" : "text-white"} ${
                  active
                    ? "scale-[1.015] shadow-2xl ring-2 ring-orange ring-offset-2 ring-offset-cream"
                    : "opacity-90"
                }`}
              >
                {photo && (
                  <>
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading="eager"
                      className={`absolute inset-0 h-full w-full object-cover object-[center_18%] transition-transform duration-700 ${active ? "scale-105" : ""}`}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  </>
                )}
                <span className={`absolute top-6 left-7 font-mono text-xs ${dark ? "text-white/70" : "text-grey"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`absolute top-6 right-7 font-mono text-xs ${dark ? "text-white/70" : "text-grey"}`}>
                  {step.label}
                </span>
                <span className="absolute right-7 bottom-7 left-7 block">
                  <span className="block text-4xl font-bold tracking-[-0.03em] sm:text-[44px]">{step.title}</span>
                  <span className={`mt-2 block max-w-md leading-relaxed ${dark ? "text-white/90" : "text-ink/80"}`}>
                    {step.text}
                  </span>
                  <span className={`mt-5 block h-[3px] overflow-hidden rounded-full ${dark ? "bg-white/25" : "bg-ink/10"}`}>
                    {active && (
                      <span
                        ref={progressRef}
                        className="block h-full origin-left rounded-full bg-orange"
                        style={{ transform: "scaleX(0)" }}
                      />
                    )}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div data-reveal className="mt-6 flex items-center gap-2" aria-hidden="true">
          {processSteps.map((step, i) => (
            <span
              key={step.title}
              className={`h-1.5 rounded-full transition-all duration-500 ${activeStep === i ? "w-10 bg-orange" : "w-4 bg-line"}`}
            />
          ))}
          <span className="ml-3 font-mono text-xs text-grey">
            {String(activeStep + 1).padStart(2, "0")} / 04
          </span>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="scroll-mt-6 px-2 pt-24 sm:px-4 sm:pt-32">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <img
            data-reveal
            src="/photos/about.jpg"
            alt="Aiman Uddin Siam"
            loading="eager"
            className="aspect-[4/5] w-full rounded-3xl object-cover object-top"
          />
          <div className="lg:pt-10">
            <h2 data-reveal className="text-5xl leading-[1.02] font-bold tracking-[-0.04em] sm:text-6xl">
              I&apos;m Aiman.{" "}
              <span className="text-grey">
                I care about the details nobody notices until they&apos;re
                wrong.
              </span>
            </h2>
            <p data-reveal className="mt-8 max-w-xl text-lg leading-relaxed text-ink/85">
              I served in the Bangladesh Navy for over two years, then moved
              into web development through the Programming Hero course and a
              paid internship at Growthly IT, where I worked on a recruitment
              platform for US aviation professionals.
            </p>
            <p data-reveal className="mt-5 max-w-xl text-lg leading-relaxed text-ink/85">
              Since then I have shipped live products of my own — a job board
              for freshers, a movie discovery site and a tournament platform.
              I am based in Chattogram and open to remote junior roles and
              freelance website projects, worldwide.
            </p>
            <dl data-reveal className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8">
              {[
                ["Based in", "Chattogram, Bangladesh"],
                ["Before code", "Bangladesh Navy, 2021–2024"],
                ["Internship", "Growthly IT, Aug 2025 – Jan 2026"],
                ["Stack", "React · Next.js · TypeScript"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="mono-label text-grey">{k}</dt>
                  <dd className="mt-1.5 font-medium tracking-tight">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- RÉSUMÉ ---------- */}
      <section className="px-2 pt-24 sm:px-4 sm:pt-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 data-reveal className="text-5xl font-bold tracking-[-0.04em] sm:text-6xl lg:text-[64px]">
              My résumé
            </h2>
            <div data-reveal className="mt-8">
              <PillButton href={CV_URL} variant="black">
                Download CV
              </PillButton>
              <p className="mt-4 font-mono text-xs text-grey">PDF · Aiman Uddin Siam</p>
            </div>
          </div>

          <div>
            {[
              {
                role: "Web Developer Intern",
                org: "Growthly IT — remote, German-based team",
                period: "Aug 2025 – Jan 2026",
                text: "Paid internship. As part of a 4-person team, built pages and dashboard screens for AviHire, a recruitment platform for aviation professionals in the US, with Next.js, React and Tailwind CSS.",
              },
              {
                role: "Service member",
                org: "Bangladesh Navy",
                period: "Dec 2021 – Apr 2024",
                text: "Served for over two years before moving into web development. Discipline, teamwork and finishing what I start come from here.",
              },
              {
                role: "Web development course",
                org: "Programming Hero",
                period: "Completed",
                text: "Full-stack web development training covering React, Next.js, Node.js and databases, with project work throughout.",
              },
              {
                role: "Higher Secondary Certificate",
                org: "Humanities · Chattogram Board",
                period: "2026",
                text: "Completed as a private candidate while building a career in web development.",
              },
            ].map((job) => (
              <div key={job.role} data-reveal className="border-t border-line py-7 last:border-b">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-2xl font-bold tracking-[-0.02em]">{job.role}</h3>
                  <p className="font-mono text-xs whitespace-nowrap text-grey">{job.period}</p>
                </div>
                <p className="mt-1 text-grey">{job.org}</p>
                <p className="mt-3 max-w-xl leading-relaxed text-ink/80">{job.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="px-2 pt-24 sm:px-4 sm:pt-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 data-reveal className="text-5xl leading-[1.02] font-bold tracking-[-0.04em] sm:text-6xl">
              Questions,
              <br />
              answered
            </h2>
            <div data-reveal className="mt-10 flex max-w-sm gap-4 rounded-3xl bg-white p-5">
              <img
                src="/photos/about.jpg"
                alt="Aiman Uddin Siam"
                loading="eager"
                className="h-16 w-16 shrink-0 rounded-2xl object-cover object-top"
              />
              <div>
                <p className="text-sm leading-relaxed">
                  Still deciding? Write a few lines about your project and
                  I&apos;ll reply with an honest recommendation.
                </p>
                <a
                  href="mailto:ausiaam83@gmail.com"
                  className="mt-2 inline-block text-sm font-medium underline underline-offset-4 hover:text-orange"
                >
                  Write to me
                </a>
              </div>
            </div>
          </div>

          <div>
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} data-reveal className="border-t border-line last:border-b">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={open}
                  >
                    <span className="text-lg font-bold tracking-tight">{f.q}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        open ? "bg-orange text-white" : "bg-white text-ink"
                      }`}
                    >
                      {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-7 leading-relaxed text-ink/80">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="scroll-mt-6 px-2 pt-24 pb-24 sm:px-4 sm:pt-32 sm:pb-32">
        <div data-reveal className="rounded-3xl bg-ink px-6 py-14 text-white sm:px-12 sm:py-20">
          <p className="mono-label text-orange">— Available for work</p>
          <h2 className="mt-5 max-w-4xl text-5xl leading-[1.0] font-bold tracking-[-0.04em] sm:text-7xl">
            Have a project in mind?{" "}
            <span className="text-white/50">Let&apos;s build it properly.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Tell me what you need — a new website, a web app, or help fixing
            the one you have. I reply by email or WhatsApp.
          </p>

          <WhatsAppForm />

          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-8 text-sm font-medium">
            <a href="mailto:ausiaam83@gmail.com" className="hover:text-orange">
              ausiaam83@gmail.com
            </a>
            <a href="https://github.com/Aiman03-del" target="_blank" rel="noreferrer" className="hover:text-orange">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aiman-uddin-721011204"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange"
            >
              LinkedIn
            </a>
            <a href="https://www.fiverr.com/aimanuddin" target="_blank" rel="noreferrer" className="hover:text-orange">
              Fiverr
            </a>
            <a href="https://t.me/aimanwebdev" target="_blank" rel="noreferrer" className="hover:text-orange">
              Telegram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
