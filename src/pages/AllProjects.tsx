import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { useProjects, type PortfolioProject } from "../lib/projects";
import SEO from "../components/SEO";

type Project = PortfolioProject;
type View = "grid" | "index";

/* Honest grouping of the real categories in profile.ts:
   product-like builds vs. brand/business sites. */
const WEB_APP_IDS = new Set([
  "visimet",
  "freshhire",
  "cineorbit",
  "falcon-warriors",
  "wicketline",
  "brainiacs",
  "resumly",
  "fourier",
]);

const FILTERS = [
  { id: "all", label: "All work" },
  { id: "apps", label: "Web apps" },
  { id: "sites", label: "Websites" },
] as const;
type FilterId = (typeof FILTERS)[number]["id"];

const themes = ["bg-white text-ink", "bg-ink text-white", "bg-beige text-ink"];

function matches(p: Project, filter: FilterId) {
  if (filter === "all") return true;
  return filter === "apps" ? WEB_APP_IDS.has(p.id) : !WEB_APP_IDS.has(p.id);
}

function ProjectThumb({
  project,
  className,
  eager = false,
}: {
  project: Project;
  className: string;
  eager?: boolean;
}) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading={eager ? "eager" : "lazy"}
        className={className}
      />
    );
  }
  return (
    <div
      className={`flex items-center justify-center bg-orange px-4 text-center ${className}`}
      aria-label={`${project.title} — no screenshot yet`}
    >
      <span className="text-2xl font-bold tracking-[-0.03em] text-white uppercase sm:text-3xl">
        {project.title}
      </span>
    </div>
  );
}

export default function AllProjects() {
  /* AviHire is internship work, shown separately on the home page. */
  const projects = useProjects().filter((p) => p.id !== "avihire");
  const [filter, setFilter] = useState<FilterId>("all");
  const [view, setView] = useState<View>("grid");
  const reduce = useReducedMotion();

  /* Index view: one floating preview that follows the cursor with lerp
     lag (desktop fine-pointer only). The last hovered image stays mounted
     while it fades out so it never flashes empty. */
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const previewPos = useRef({ x: -400, y: -400, tx: -400, ty: -400 });

  useEffect(() => {
    if (view !== "index") return;
    let raf = 0;
    const loop = () => {
      const pos = previewPos.current;
      const k = reduce ? 1 : 0.12;
      pos.x += (pos.tx - pos.x) * k;
      pos.y += (pos.ty - pos.y) * k;
      const el = previewRef.current;
      if (el) {
        // Keep the 18rem-wide preview fully on screen horizontally.
        const x = Math.min(Math.max(pos.x, 152), window.innerWidth - 152);
        // Above the cursor, flipping below it near the top of the viewport
        // so the fixed header never covers the preview.
        const lift = pos.y < 260 ? "28px" : "calc(-100% - 28px)";
        el.style.transform = `translate3d(${x}px, ${pos.y}px, 0) translate(-50%, ${lift})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const hide = () => setPreviewVisible(false);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", hide);
    };
  }, [view, reduce]);

  const onIndexMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches)
      return;
    const pos = previewPos.current;
    // First move after entering: snap to the cursor instead of flying in.
    if (!previewVisible) {
      pos.x = e.clientX;
      pos.y = e.clientY;
    }
    pos.tx = e.clientX;
    pos.ty = e.clientY;
    // Re-show after a scroll hid it while the cursor stayed over a row.
    if (previewId) setPreviewVisible(true);
  };

  const counts = useMemo(
    () =>
      Object.fromEntries(
        FILTERS.map((f) => [f.id, projects.filter((p) => matches(p, f.id)).length]),
      ) as Record<FilterId, number>,
    [projects],
  );
  const visible = projects.filter((p) => matches(p, filter));

  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: {
      duration: 0.55,
      delay: Math.min(i, 5) * 0.06,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-5">
      <SEO title="Work" name="Aiman Uddin Siam" description="Selected work by Aiman Uddin Siam — JR Sportswear, Wicketline, Falcon Warriors, FreshHire and more live projects built with React, Next.js, TypeScript and Supabase." />
      <section className="px-2 pt-28 pb-24 sm:px-4 sm:pt-36 sm:pb-32">
        {/* ---------- Header ---------- */}
        <motion.div {...rise(0)}>
          <p className="mono-label text-orange-dark">
            — Selected work · {String(projects.length).padStart(2, "0")} projects
          </p>
          <h1 className="mt-3 text-[clamp(4.5rem,15vw,13rem)] leading-[0.9] font-bold tracking-[-0.04em]">
            Work
            <sup className="ml-3 align-super font-mono text-base font-normal tracking-normal text-grey sm:text-xl">
              ({projects.length})
            </sup>
          </h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-xl text-lg leading-relaxed text-ink/80">
              Sites and web apps I have built — a store, a cricket scoring
              app, a job board, dashboards and more. Open any project to see
              what it does.
            </p>
            <p className="mono-label hidden text-grey md:block">
              React · Next.js · TypeScript
            </p>
          </div>
        </motion.div>

        {/* ---------- Filters + view toggle ---------- */}
        <motion.div
          {...rise(1)}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6"
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(f.id);
                    setPreviewVisible(false);
                  }}
                  className={`inline-flex items-baseline gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-cream-light hover:border-ink/40"
                  }`}
                >
                  {f.label}
                  <span
                    className={`font-mono text-[11px] ${active ? "text-orange" : "text-grey"}`}
                  >
                    {counts[f.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="flex rounded-full border border-line bg-cream-light p-1"
            role="group"
            aria-label="Change layout"
          >
            {(
              [
                { id: "grid", label: "Grid", Icon: LayoutGrid },
                { id: "index", label: "Index", Icon: List },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setView(id);
                  setPreviewVisible(false);
                }}
                aria-pressed={view === id}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  view === id ? "bg-ink text-white" : "text-ink/70 hover:text-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ---------- Grid / Index ---------- */}
        <AnimatePresence mode="wait">
          {view === "grid" ? (
            <motion.div
              key={`grid-${filter}`}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-10 grid gap-5 md:grid-cols-2"
            >
              {visible.map((p, i) => {
                const theme = themes[projects.indexOf(p) % themes.length];
                const dark = theme.includes("bg-ink");
                return (
                  <motion.article
                    key={p.id}
                    {...rise(i)}
                    className={`flex flex-col overflow-hidden rounded-[2rem] ${theme}`}
                  >
                    <Link
                      to={`/projects/${p.id}`}
                      className="group relative block p-3 pb-0"
                      data-cursor-label="View project"
                      aria-label={`${p.title} — view project`}
                    >
                      <span className="block overflow-hidden rounded-3xl">
                        <ProjectThumb
                          project={p}
                          eager={i < 2}
                          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06] sm:h-72"
                        />
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col p-7 sm:p-8">
                      <div className="flex items-center justify-between gap-4">
                        <span className={`font-mono text-xs ${dark ? "text-white/60" : "text-grey"}`}>
                          {String(projects.indexOf(p) + 1).padStart(2, "0")} /{" "}
                          {String(projects.length).padStart(2, "0")}
                        </span>
                        <span className={`mono-label ${dark ? "text-white/60" : "text-grey"}`}>
                          {p.category}
                        </span>
                      </div>
                      <h2 className="mt-5 text-4xl font-bold tracking-[-0.035em] sm:text-[2.6rem] sm:leading-none">
                        <Link to={`/projects/${p.id}`} className="hover:text-orange">
                          {p.title}
                        </Link>
                      </h2>
                      <p className={`mt-3 leading-relaxed ${dark ? "text-white/85" : "text-ink/80"}`}>
                        {p.shortDescription}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {p.techStack.map((t) => (
                          <span
                            key={t}
                            className={`rounded-full border px-3 py-1 text-[13px] ${
                              dark ? "border-white/25" : "border-ink/20"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto flex flex-wrap items-center gap-5 pt-8">
                        {p.demoUrl && (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-sm font-medium transition-transform hover:-translate-y-0.5 ${
                            dark ? "bg-white text-ink" : "bg-ink text-white"
                          }`}
                        >
                          View live site
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-full ${
                              dark ? "bg-orange text-white" : "bg-white text-ink"
                            }`}
                          >
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        </a>
                        )}
                        <Link
                          to={`/projects/${p.id}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 hover:text-orange"
                        >
                          Details <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`index-${filter}`}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-10 border-t border-line"
              onMouseMove={onIndexMove}
              onMouseLeave={() => setPreviewVisible(false)}
            >
              {visible.map((p, i) => (
                <motion.div key={p.id} {...rise(i)}>
                  <Link
                    to={`/projects/${p.id}`}
                    onMouseEnter={() => {
                      setPreviewId(p.id);
                      if (
                        window.matchMedia(
                          "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
                        ).matches
                      )
                        setPreviewVisible(true);
                    }}
                    className="group relative flex items-center gap-4 border-b border-line px-2 py-5 transition-colors hover:bg-cream-light sm:gap-8 sm:px-4 sm:py-7"
                  >
                    <span className="font-mono text-xs text-grey">
                      {String(projects.indexOf(p) + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-3xl font-bold tracking-[-0.035em] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-orange sm:text-5xl">
                        {p.title}
                      </span>
                      <span className="mono-label mt-1.5 block text-grey">
                        {p.category} · {p.techStack.slice(0, 3).join(" / ")}
                      </span>
                    </span>

                    {/* Inline thumb (mobile/tablet) */}
                    <span className="block w-20 shrink-0 overflow-hidden rounded-xl sm:w-28 lg:hidden">
                      <ProjectThumb
                        project={p}
                        className="aspect-[16/10] w-full object-cover object-top"
                      />
                    </span>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-white sm:h-12 sm:w-12">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating cursor-following preview (index view, desktop) */}
        {view === "index" && (
          <div
            ref={previewRef}
            aria-hidden="true"
            className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-72 will-change-transform lg:block ${
              previewVisible ? "opacity-100" : "opacity-0"
            } transition-opacity duration-300`}
          >
            <div
              className={`relative aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl transition-transform duration-300 ${
                previewVisible ? "scale-100 rotate-0" : "scale-95 rotate-2"
              }`}
            >
              {projects.map((p) => (
                <img
                  key={p.id}
                  src={p.image}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-200 ${
                    previewId === p.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        <motion.p {...rise(2)} className="mono-label mt-14 text-center text-grey">
          Showing {visible.length} of {projects.length} projects
        </motion.p>
      </section>
    </div>
  );
}
