import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { profileData } from "../data/profile";
import SEO from "../components/SEO";

const SERVICES = [
  {
    id: "websites",
    number: "01",
    title: "Websites",
    image: "/photos/services-1.webp",
    description:
      "A clean, fast website for your business or brand — the kind of site a visitor understands in a few seconds and can act on without hunting for a phone number or a booking button. I build with React and Tailwind CSS, so pages load quickly and look right on phones, tablets and desktops.",
    deliverables: [
      "Custom design matched to your brand, not a copied template",
      "Home, services, about and contact pages",
      "Fully responsive layout for mobile, tablet and desktop",
      "Contact form and clear call-to-action buttons",
      "Basic on-page SEO — titles, descriptions and headings",
    ],
    related: ["l-or-sombre", "healers", "noir-expresso"],
  },
  {
    id: "development",
    number: "02",
    title: "Web apps / Development",
    image: "/photos/services-2.webp",
    description:
      "When a plain website is not enough — dashboards, job boards, booking flows, user accounts. I build web apps with Next.js, React and TypeScript, with Supabase or PostgreSQL behind them. During my internship at Growthly IT I worked on AviHire, a recruitment platform built by a team of 4, and since then I have shipped my own live products like FreshHire and CineOrbit.",
    deliverables: [
      "Next.js / React front end with TypeScript",
      "User accounts, login and protected pages",
      "Database-backed features with Supabase or PostgreSQL",
      "Dashboards, search, filters and admin screens",
      "Deployment on Vercel with a live URL you can share",
    ],
    related: ["freshhire", "cineorbit", "falcon-warriors", "brainiacs"],
  },
  {
    id: "ecommerce",
    number: "03",
    title: "E-commerce",
    image: "/photos/services-3.webp",
    description:
      "A storefront that makes your products easy to browse and easy to buy. I build product listings, category pages and product detail pages with clear pricing and a simple path to checkout. Glowify, a skincare storefront front end, is an example of the layout and browsing experience I can build for a shop.",
    deliverables: [
      "Product listings with categories and search",
      "Product pages with photos, details and pricing",
      "Cart and checkout flow layout",
      "Mobile-first design — most shoppers are on phones",
      "Easy-to-update product structure as your range grows",
    ],
    related: ["glowify"],
  },
  {
    id: "ui-ux",
    number: "04",
    title: "UI/UX & redesign",
    image: "/photos/services-4.webp",
    description:
      "If your current site looks dated or visitors leave without contacting you, I can redesign it — cleaner layout, clearer hierarchy, and pages that guide people to the next step. I work in Figma first so you can see the new look before anything is built, then rebuild it in React or Next.js.",
    deliverables: [
      "Review of your current site and what is holding it back",
      "New layout and visual design in Figma for your approval",
      "Cleaner typography, spacing and colour use",
      "Rebuild of the approved design in React / Next.js",
      "Responsive checks across screen sizes",
    ],
    related: ["resumly", "avihire"],
  },
  {
    id: "care",
    number: "05",
    title: "Care & support",
    image: "/photos/services-5.webp",
    description:
      "A website is not finished on launch day. I can look after yours — fixing bugs, updating content, adding small features and keeping an eye on performance. My own live sites, FreshHire and CineOrbit, are updated and maintained by me, so I know what ongoing care actually involves.",
    deliverables: [
      "Bug fixes and layout or responsive issue repairs",
      "Content updates — text, images, new sections",
      "Small feature additions as your needs change",
      "Performance and loading-speed checks",
      "Deployment updates so changes go live safely",
    ],
    related: ["freshhire", "cineorbit"],
  },
] as const;

export default function Services() {
  const reduce = useReducedMotion();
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
      <SEO
        title="Services"
        name="Aiman Uddin Siam"
        description="Websites, web apps, e-commerce, UI/UX redesign and ongoing care by Aiman Uddin Siam — React, Next.js and TypeScript developer in Chattogram, Bangladesh."
      />
      <section className="px-2 pt-32 pb-24 sm:px-4 sm:pb-32">
        {/* ---------- Hero ---------- */}
        <motion.div {...rise(0)}>
          <p className="mono-label text-orange-dark">— Services · What I can build for you</p>
          <h1 className="font-display mt-3 text-[clamp(4.5rem,15vw,13rem)] leading-[0.85] font-extrabold tracking-[-0.01em] uppercase">
            Services
            <sup className="ml-3 align-super font-mono text-base font-normal tracking-normal text-grey normal-case sm:text-xl">
              (05)
            </sup>
          </h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-xl text-lg leading-relaxed text-ink/80">
              Five ways I can help, from a first business website to a full web
              app with accounts and a dashboard. Every service below links to
              live work, so you can see exactly what you would be getting.
            </p>
            <nav aria-label="Jump to a service" className="flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-full border border-line bg-cream-light px-4 py-2 text-sm font-medium transition-colors hover:border-ink/40"
                >
                  <span className="mr-1.5 font-mono text-[11px] text-orange-dark">{s.number}</span>
                  {s.title}
                </a>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* ---------- Service articles ---------- */}
        <div className="mt-16 flex flex-col gap-6">
          {SERVICES.map((s, i) => {
            const related = s.related
              .map((id) => profileData.projects.find((p) => p.id === id))
              .filter((p): p is (typeof profileData.projects)[number] => Boolean(p));
            return (
              <motion.article
                key={s.id}
                id={s.id}
                {...rise(i)}
                className="scroll-mt-32 rounded-[2rem] bg-cream-light p-6 sm:p-10"
              >
                <div className="grid items-start gap-10 lg:grid-cols-2">
                  <div>
                    <p className="mono-label text-orange-dark">
                      {s.number} / 05 — Service
                    </p>
                    <h2 className="font-display mt-3 text-5xl leading-[0.9] font-extrabold tracking-[-0.01em] uppercase sm:text-7xl">
                      {s.title}
                    </h2>
                    <p className="mt-5 max-w-xl leading-relaxed text-ink/80">{s.description}</p>
                    <p className="mono-label mt-8 text-grey">What you get</p>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-3 text-ink/85">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange text-white">
                            <Check className="h-3 w-3" />
                          </span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="mt-9 inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                    >
                      Start a project
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>

                  <div className="overflow-hidden rounded-[1.75rem] bg-[#f6d7bd] p-3">
                    <img
                      src={s.image}
                      alt={`${s.title} — illustration`}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="aspect-[4/3] w-full rounded-3xl object-cover object-top"
                    />
                  </div>
                </div>

                {/* Related work */}
                <div className="mt-10 border-t border-line pt-7">
                  <p className="mono-label text-grey">Related work</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {related.map((p) => (
                      <Link
                        key={p.id}
                        to={`/projects/${p.id}`}
                        data-cursor-label="View project"
                        aria-label={`${p.title} — view project`}
                        className="group overflow-hidden rounded-3xl bg-white"
                      >
                        <span className="block overflow-hidden">
                          <img
                            src={p.image}
                            alt={`${p.title} screenshot`}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                        </span>
                        <span className="flex items-center justify-between gap-3 px-5 py-4">
                          <span>
                            <span className="block font-bold tracking-[-0.02em] group-hover:text-orange">
                              {p.title}
                            </span>
                            <span className="mono-label mt-1 block text-grey">{p.category}</span>
                          </span>
                          <ArrowUpRight className="h-5 w-5 shrink-0 text-grey transition-colors group-hover:text-orange" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ---------- CTA band ---------- */}
        <motion.div
          {...rise(2)}
          className="hero-orange mt-6 rounded-[2rem] p-8 text-white sm:p-12"
        >
          <p className="mono-label text-white/80">— Not sure which one fits?</p>
          <h2 className="font-display mt-3 max-w-3xl text-5xl leading-[0.9] font-extrabold uppercase sm:text-7xl">
            Tell me about your project
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-white/90">
            Send a few lines about what you need and I will reply with honest
            next steps — what it would take, and whether I am the right person
            for it.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            Get in touch
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
