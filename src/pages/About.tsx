import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { profileData } from "../data/profile";
import SEO from "../components/SEO";

gsap.registerPlugin(ScrollTrigger);

/* Stack counts computed from the 11 real projects in profile data. */
const stackCounts = (() => {
  const counts = new Map<string, number>();
  for (const p of profileData.projects) {
    for (const t of p.techStack) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, count]) => ({ name, count }));
})();

const PRINCIPLES = [
  {
    n: "01 / 04",
    title: "Clarity. Every page has one job.",
    desc: "Layouts, words and buttons that point visitors to what they came for — no clutter, no confusion.",
  },
  {
    n: "02 / 04",
    title: "Speed. Fast on every screen.",
    desc: "Light pages, checked on phone and desktop before launch, so visitors never wait around.",
  },
  {
    n: "03 / 04",
    title: "Honesty. Straight answers, always.",
    desc: "Clear price, clear timeline, clear limits. If something is not possible, you hear it from me first.",
  },
  {
    n: "04 / 04",
    title: "Support. I stay after launch.",
    desc: "Updates, fixes and small changes after the site goes live, for as long as you need them.",
  },
] as const;

const GALLERY = [
  {
    src: "/photos/process-4.webp",
    alt: "Aiman planning a project at his desk",
    caption: "Planning first, before any code is written",
    offset: false,
    fit: "landscape",
  },
  {
    src: "/projects/freshhire.jpg",
    alt: "FreshHire job board homepage",
    caption: "FreshHire — a live job board, built end to end",
    offset: true,
    fit: "landscape",
  },
  {
    src: "/photos/about.jpg",
    alt: "Aiman Uddin Siam",
    caption: "Aiman Uddin Siam — Chattogram, Bangladesh",
    offset: false,
    fit: "portrait",
  },
] as const;

function StartPill({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/contact"
      className={`inline-flex items-center gap-4 rounded-full bg-[#ff4d1f] py-1.5 pr-1.5 pl-6 text-[15px] font-medium text-white transition-transform hover:-translate-y-0.5 ${className}`}
    >
      Start a project
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#ff4d1f]">
        <ArrowRight className="h-4.5 w-4.5" />
      </span>
    </Link>
  );
}

/**
 * Reference headline treatment: every line sits in an overflow-hidden
 * mask and its inner span rises translateY(110%) -> 0, ~1s expo ease,
 * staggered. Hero headline plays on load, section headlines on scroll.
 * The small bottom padding keeps descenders (g, p, y) from clipping.
 */
function MaskedHeadline({
  as: Tag = "h2",
  lines,
  className = "",
  onLoad = false,
}: {
  as?: "h1" | "h2";
  lines: ReactNode[];
  className?: string;
  onLoad?: boolean;
}) {
  return (
    <Tag className={className} data-mask-lines={onLoad ? "load" : "scroll"}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
        >
          <span className="about-line-inner block will-change-transform">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

export default function About() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const frame = root.querySelector<HTMLElement>("[data-hero-frame]");
    const caption = root.querySelector<HTMLElement>("[data-hero-caption]");
    const captionBelow = root.querySelector<HTMLElement>(
      "[data-hero-caption-below]",
    );

    // Reduced motion: everything static and fully visible, photo full width.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (frame) frame.style.width = "100%";
      if (caption) caption.style.display = "none";
      if (captionBelow) captionBelow.classList.remove("lg:hidden");
      return;
    }

    const ctx = gsap.context(() => {
      /* 1 — Headline line-mask rise */
      gsap.utils
        .toArray<HTMLElement>("[data-mask-lines]")
        .forEach((headline) => {
          const lines = headline.querySelectorAll(".about-line-inner");
          gsap.set(lines, { yPercent: 110 });
          gsap.to(lines, {
            yPercent: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.09,
            delay: headline.dataset.maskLines === "load" ? 0.15 : 0,
            scrollTrigger:
              headline.dataset.maskLines === "load"
                ? undefined
                : { trigger: headline, start: "top 86%", once: true },
          });
        });

      /* 2 — .rv fade-rise reveals */
      gsap.utils.toArray<HTMLElement>(".rv").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            delay: Number(el.dataset.rvDelay || 0),
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });

      /* 3 — Hero photo frame expands on scroll (desktop only) */
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const wrap = root.querySelector<HTMLElement>("[data-hero-photo]");
        const img = root.querySelector<HTMLElement>("[data-hero-img]");
        if (!wrap || !frame) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 82%",
            end: "top 22%",
            scrub: 0.6,
          },
        });
        tl.to(frame, { width: "100%", ease: "none" }, 0);
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.16, yPercent: -3 },
            { scale: 1.04, yPercent: 3, ease: "none" },
            0,
          );
        }
        if (caption) {
          tl.to(caption, { opacity: 0, y: -14, ease: "none" }, 0);
        }
      });

      /* 4 — Principles: word-by-word scroll reveal */
      gsap.utils.toArray<HTMLElement>("[data-principle]").forEach((row) => {
        const words = row.querySelectorAll(".p-word");
        const desc = row.querySelector<HTMLElement>("[data-principle-desc]");
        gsap.set(words, { opacity: 0.16 });
        gsap.to(words, {
          opacity: 1,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: {
            trigger: row,
            start: "top 78%",
            end: "top 38%",
            scrub: 0.4,
          },
        });
        if (desc) {
          gsap.fromTo(
            desc,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "expo.out",
              scrollTrigger: {
                trigger: row,
                start: "top 62%",
                toggleActions: "play none none reverse",
              },
            },
          );
        }
      });
    }, root);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10"
    >
      <SEO
        title="About"
        name="Aiman Uddin Siam"
        description="About Aiman Uddin Siam — junior full-stack developer in Chattogram, Bangladesh. Ex-Bangladesh Navy, Growthly IT intern, building with React, Next.js and TypeScript."
      />

      {/* ---------- Hero ---------- */}
      <section className="pt-36 sm:pt-44">
        <p className="rv mono-label flex items-center gap-2 text-ink/70">
          <span className="h-2 w-2 animate-[breathe_2s_ease-in-out_infinite] rounded-full bg-green-500" />
          Available for projects — remote, worldwide
        </p>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <MaskedHeadline
            as="h1"
            onLoad
            lines={["I build websites,", "then I launch", "them."]}
            className="text-[clamp(3.2rem,7.2vw,6.8rem)] leading-[0.98] font-semibold tracking-[-0.045em]"
          />
          <div className="rv lg:pt-4" data-rv-delay="0.25">
            <p className="max-w-xl text-xl leading-relaxed tracking-[-0.01em] sm:text-2xl sm:leading-relaxed">
              I&rsquo;m Aiman, a junior full-stack developer. I take each
              site from the first conversation to launch and beyond, so the
              person who builds your website is the one you talk to.
            </p>
            <StartPill className="mt-8" />
          </div>
        </div>

        {/* Photo frame: 64% right-aligned, expands to full width on scroll */}
        <div data-hero-photo className="relative mt-16">
          <div
            data-hero-caption
            className="absolute top-0 left-0 hidden w-[31%] pr-8 lg:block"
          >
            <p className="font-mono text-[13px] leading-relaxed text-grey">
              Aiman Uddin Siam
              <br />
              Junior full-stack developer
              <br />
              Working with clients worldwide
            </p>
            <div className="mt-10 flex flex-col gap-6">
              <p>
                <span className="block text-4xl font-semibold tracking-[-0.03em]">
                  11
                </span>
                <span className="mt-1 block font-mono text-[13px] text-grey">
                  projects in the portfolio
                </span>
              </p>
              <p>
                <span className="block text-4xl font-semibold tracking-[-0.03em]">
                  7
                </span>
                <span className="mt-1 block font-mono text-[13px] text-grey">
                  core tools in the stack
                </span>
              </p>
            </div>
          </div>

          <div
            data-hero-frame
            className="ml-auto w-full overflow-hidden rounded-[1.75rem] lg:w-[64%]"
          >
            <img
              data-hero-img
              src="/photos/about-desk.webp"
              alt="Aiman working at his desk"
              loading="eager"
              className="aspect-[1600/893] w-full object-cover object-[center_20%] will-change-transform lg:aspect-auto lg:h-[min(78vh,760px)]"
            />
          </div>

          <div data-hero-caption-below className="mt-5 lg:hidden">
            <p className="font-mono text-[13px] leading-relaxed text-grey">
              Aiman Uddin Siam — Junior full-stack developer
              <br />
              Working with clients worldwide · 11 projects in the portfolio
            </p>
          </div>
        </div>
      </section>

      {/* ---------- One person, start to finish ---------- */}
      <section className="mt-32 grid items-start gap-12 sm:mt-44 lg:grid-cols-2 lg:gap-20">
        <MaskedHeadline
          lines={["One person,", "start to finish"]}
          className="text-[clamp(2.8rem,5.5vw,5.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]"
        />
        <div>
          <p className="rv text-2xl leading-snug tracking-[-0.02em] sm:text-[1.7rem]">
            I work with small businesses, founders and creators who need a
            site that looks professional and works properly — and teams
            hiring a remote junior developer.
          </p>
          <div className="mt-8 flex flex-col gap-6 text-lg leading-relaxed text-ink/85">
            <p className="rv">
              Every project starts with clear goals and your audience, set
              down before any code is written. Then I build every layout
              mobile first with React, Next.js and TypeScript, and hand over
              a site you can actually use.
            </p>
            <p className="rv">
              My path here was not a straight line: Bangladesh Navy service
              from December 2021 to April 2024, then a paid internship at
              Growthly IT, where I built the job board and employer
              dashboard for AviHire as part of a team of 4. Since then I
              have shipped 11 live projects of my own — FreshHire,
              CineOrbit and Falcon Warriors among them.
            </p>
            <p className="rv">
              After launch I stay on for updates, speed and technical
              support, so the site keeps up as the business grows.
            </p>
          </div>

          {/* Stack table with honest counts, rows fade-rise staggered */}
          <div className="mt-12 border-t border-ink/70">
            <div className="grid sm:grid-cols-3">
              {stackCounts.map((s, i) => (
                <div
                  key={s.name}
                  className="rv flex items-baseline justify-between gap-4 border-b border-line py-4 sm:pr-6"
                  data-rv-delay={String((i % 3) * 0.09)}
                >
                  <span className="text-lg font-medium tracking-[-0.01em]">
                    {s.name}
                  </span>
                  <span className="font-mono text-sm text-grey">{s.count}</span>
                </div>
              ))}
            </div>
            <p className="rv mono-label mt-4 text-grey">
              Projects in this portfolio using each tool — 11 live in total
            </p>
          </div>
        </div>
      </section>

      {/* ---------- What I hold to ---------- */}
      <section className="mt-32 sm:mt-44">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <MaskedHeadline
            lines={["What I hold to"]}
            className="text-[clamp(2.8rem,5.5vw,5.2rem)] leading-none font-semibold tracking-[-0.04em]"
          />
          <p className="rv max-w-sm text-lg leading-relaxed text-ink/85 lg:pb-2 lg:text-right">
            Four things every project has to get right before it goes live.
          </p>
        </div>
        <div className="mt-12 border-t border-ink/70">
          {PRINCIPLES.map((p) => (
            <article
              key={p.n}
              data-principle
              className="grid gap-4 border-b border-line py-10 sm:py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,6fr)_minmax(0,3.5fr)] lg:gap-10"
            >
              <p className="rv font-mono text-sm text-grey">{p.n}</p>
              <h3 className="max-w-xl text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
                {p.title.split(" ").map((word, i) => (
                  <span key={i} className="p-word">
                    {word}
                    {i < p.title.split(" ").length - 1 ? " " : ""}
                  </span>
                ))}
              </h3>
              <p
                data-principle-desc
                className="max-w-sm text-lg leading-relaxed text-ink/85 lg:pt-2"
              >
                {p.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Behind the work ---------- */}
      <section className="mt-32 sm:mt-44">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <MaskedHeadline
            lines={["Behind the work"]}
            className="text-[clamp(2.8rem,5.5vw,5.2rem)] leading-none font-semibold tracking-[-0.04em]"
          />
          <div className="rv lg:pb-1 lg:text-right">
            <p className="max-w-md text-lg leading-relaxed text-ink/85">
              Planning first, then the screen, then the people who will use
              it.
            </p>
            <Link
              to="/projects"
              className="mt-3 inline-block border-b border-ink pb-0.5 font-medium transition-colors hover:border-orange hover:text-orange"
            >
              See the work
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {GALLERY.map((g, i) => (
            <figure
              key={g.src}
              className={g.offset ? "sm:mt-[clamp(0px,6vw,96px)]" : ""}
            >
              <div
                className="rv overflow-hidden rounded-[1.75rem] bg-beige"
                data-rv-delay={String(i * 0.14)}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="eager"
                  className={`w-full object-cover transition-transform duration-700 hover:scale-[1.03] ${g.fit === "landscape" ? "aspect-[4/3] object-top" : "aspect-[3/4] object-top"}`}
                />
              </div>
              <figcaption
                className="rv mt-4 font-mono text-[13px] text-grey"
                data-rv-delay={String(i * 0.14 + 0.08)}
              >
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="mt-32 mb-24 grid gap-4 sm:mt-44 lg:grid-cols-2">
        <div className="rv flex min-h-[32rem] flex-col justify-between rounded-[1.75rem] bg-ink p-8 text-white sm:p-12">
          <MaskedHeadline
            lines={[
              "Tell me about the",
              <>
                website <span className="text-[#ff4d1f]">you need.</span>
              </>,
            ]}
            className="text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.02] font-semibold tracking-[-0.04em]"
          />
          <div className="mt-16 flex flex-wrap items-end justify-between gap-8">
            <StartPill />
            <div className="font-mono text-[13px] leading-relaxed text-white/70">
              <p className="flex items-center gap-2 text-white">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Available for projects
              </p>
              <a
                href={`mailto:${profileData.personal.email}`}
                className="transition-colors hover:text-orange"
              >
                {profileData.personal.email}
              </a>
            </div>
          </div>
        </div>
        <div
          className="rv overflow-hidden rounded-[1.75rem]"
          data-rv-delay="0.12"
        >
          <img
            src="/photos/suit.jpg"
            alt="Aiman Uddin Siam"
            loading="eager"
            className="h-full min-h-[28rem] w-full object-cover object-top"
          />
        </div>
      </section>
    </div>
  );
}
