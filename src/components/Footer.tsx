import { Link } from "react-router-dom";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { profileData } from "../data/profile";

const { personal } = profileData;

const menu = [
  { label: "Works", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Websites", href: "/services#websites" },
  { label: "Web apps / Development", href: "/services#development" },
  { label: "E-commerce", href: "/services#ecommerce" },
  { label: "UI/UX & redesign", href: "/services#ui-ux" },
  { label: "Care & support", href: "/services#care" },
];

const socials = [
  { label: "GitHub", href: personal.githubUrl },
  { label: "LinkedIn", href: personal.linkedinUrl },
  { label: "Fiverr", href: "https://www.fiverr.com/aimanuddin" },
  { label: "X (Twitter)", href: personal.twitterUrl },
  { label: "Telegram", href: personal.telegramUrl },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="mx-auto w-full max-w-[1440px] px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="overflow-hidden rounded-[2rem] bg-ink px-6 pt-12 pb-6 text-white sm:px-10 sm:pt-16">
        {/* CTA row */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="mono-label text-orange">— Got a project in mind?</p>
            <p className="mt-3 max-w-xl text-4xl leading-[1.02] font-bold tracking-[-0.035em] sm:text-6xl">
              Let&apos;s build something that works.
            </p>
          </div>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-3 rounded-full bg-orange py-1.5 pr-1.5 pl-5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            {personal.email}
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Link columns */}
        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer">
            <p className="mono-label text-white/50">Menu</p>
            <ul className="mt-4 space-y-2.5">
              {menu.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="font-medium transition-colors hover:text-orange">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services">
            <p className="mono-label text-white/50">Services</p>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="font-medium transition-colors hover:text-orange">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mono-label text-white/50">Socials</p>
            <ul className="mt-4 space-y-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 font-medium transition-colors hover:text-orange"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition-colors group-hover:text-orange" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono-label text-white/50">Contact</p>
            <ul className="mt-4 space-y-2.5 font-medium">
              <li>
                <a href={`mailto:${personal.email}`} className="transition-colors hover:text-orange">
                  {personal.email}
                </a>
              </li>
              <li className="text-white/70">{personal.location}</li>
              <li className="flex items-center gap-2 text-white/70">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Available for remote work
              </li>
            </ul>
            <button
              onClick={toTop}
              className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/25 py-1.5 pr-1.5 pl-4 text-sm font-medium transition-colors hover:border-orange hover:text-orange"
            >
              Back to top
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-orange group-hover:text-white">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Giant condensed name */}
        <Link
          to="/"
          onClick={toTop}
          aria-label="Aiman Uddin — back to top"
          className="font-display mt-12 block text-center text-[15.5vw] leading-[0.82] font-extrabold tracking-[-0.01em] whitespace-nowrap uppercase select-none lg:text-[13.5rem]"
        >
          Aiman Uddin<span className="text-orange">.</span>
        </Link>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 font-mono text-[11px] tracking-[0.14em] text-white/60 uppercase">
          <span>© {year} Aiman Uddin Siam</span>
          <span className="hidden sm:inline">Chattogram, Bangladesh — working remotely</span>
          <span>React · Next.js · TypeScript</span>
        </div>
      </div>
    </footer>
  );
}
