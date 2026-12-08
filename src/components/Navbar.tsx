import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Plus, X } from "lucide-react";
import { profileData } from "../data/profile";

export const services = [
  {
    id: "websites",
    title: "Websites",
    desc: "Custom websites built from a blank page — clear, fast and easy to update.",
    image: "/photos/services-1.webp",
  },
  {
    id: "development",
    title: "Web apps / Development",
    desc: "React and Next.js apps with accounts, dashboards and databases.",
    image: "/photos/services-2.webp",
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    desc: "Storefronts that show products properly, from listing to checkout.",
    image: "/photos/services-3.webp",
  },
  {
    id: "ui-ux",
    title: "UI/UX & redesign",
    desc: "Cleaner structure and screens, grounded in how visitors actually behave.",
    image: "/photos/services-4.webp",
  },
  {
    id: "care",
    title: "Care & support",
    desc: "Updates, speed fixes and technical support after launch.",
    image: "/photos/services-5.webp",
  },
];

const projectCount = profileData.projects.length;

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const thresholdRef = useRef(640);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("debug") === "services-dropdown") {
      setPastHero(true);
      return;
    }
    setMenuOpen(false);
    setServicesOpen(false);
    if (!isHome) {
      setPastHero(true);
      return;
    }
    const measure = () => {
      const hero = document.querySelector<HTMLElement>("main section");
      if (hero) {
        thresholdRef.current =
          hero.getBoundingClientRect().bottom + window.scrollY - 110;
      }
      setPastHero(window.scrollY > thresholdRef.current);
    };
    const onScroll = () => setPastHero(window.scrollY > thresholdRef.current);
    measure();
    const t = window.setTimeout(measure, 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [isHome, pathname]);

  // Lock scroll while the mobile overlay is open
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  // Preload dropdown preview mockups so hover swaps never flash
  useEffect(() => {
    services.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
    // ?debug=services-dropdown forces the dropdown open (screenshot checks)
    if (new URLSearchParams(window.location.search).get("debug") === "services-dropdown") {
      setServicesOpen(true);
      setPastHero(true);
    }
  }, []);

  const visible = !isHome || pastHero || menuOpen;
  const workActive = pathname.startsWith("/projects");
  const servicesActive = pathname.startsWith("/services");
  const aboutActive = pathname.startsWith("/about");
  const contactActive = pathname.startsWith("/contact");

  const openServices = () => {
    window.clearTimeout(closeTimer.current);
    if (!servicesOpen) setActiveService(0);
    setServicesOpen(true);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  const navLink = (active: boolean) =>
    `relative transition-colors hover:text-orange ${active ? "text-orange" : ""}`;
  const activeDot = (
    <span className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange" />
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-[130%] opacity-0"
        }`}
        aria-hidden={!visible}
        inert={!visible}
      >
        <div className="mx-auto w-full max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-4">
          <div className="flex items-center justify-between gap-3 rounded-full border border-line/70 bg-cream/85 py-2 pr-2 pl-4 shadow-[0_10px_36px_rgba(17,17,16,0.10)] backdrop-blur-md sm:pl-5">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2.5"
              aria-label="Aiman — home"
            >
              <img
                src="/photos/suit.jpg"
                alt=""
                className="h-9 w-9 rounded-full object-cover object-top"
              />
              <span className="text-base font-bold tracking-tight text-white mix-blend-difference">
                Aiman
                <span className="hidden font-medium opacity-70 md:inline"> Uddin Siam</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Main">
              <Link to="/projects" className={navLink(workActive)}>
                Works
                {workActive && activeDot}
              </Link>

              {/* Services dropdown */}
              <div
                className="relative"
                onMouseEnter={openServices}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  onClick={() => setServicesOpen((v) => !v)}
                  onFocus={openServices}
                  className={`flex items-center gap-1 transition-colors hover:text-orange ${
                    servicesActive ? "text-orange" : ""
                  }`}
                >
                  Services
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                  {servicesActive && activeDot}
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.99 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full left-1/2 w-[420px] -translate-x-1/2 pt-4 lg:w-[720px]"
                      role="menu"
                      aria-label="Services"
                    >
                      <div className="flex overflow-hidden rounded-[1.5rem] border border-line/70 bg-white p-2 shadow-[0_24px_60px_rgba(17,17,16,0.16)]">
                        <div className="min-w-0 flex-1">
                        {services.map((s, i) => (
                          <Link
                            key={s.id}
                            to={`/services#${s.id}`}
                            role="menuitem"
                            onClick={() => setServicesOpen(false)}
                            onMouseEnter={() => setActiveService(i)}
                            onFocus={() => setActiveService(i)}
                            className={`group flex items-start gap-4 rounded-2xl px-4 py-3 transition-colors ${
                              activeService === i ? "bg-beige/70" : ""
                            }`}
                          >
                            <span className="mono-label pt-1 text-grey">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span
                                className={`block font-bold tracking-tight ${
                                  activeService === i ? "text-orange" : ""
                                }`}
                              >
                                {s.title}
                              </span>
                              <span className="mt-0.5 block text-[13px] leading-snug text-grey">
                                {s.desc}
                              </span>
                            </span>
                            <span className="relative mt-1 h-4 w-4 shrink-0 overflow-hidden text-grey group-hover:text-orange">
                              <ArrowRight className="absolute inset-0 h-4 w-4 -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
                              <ArrowRight className="absolute inset-0 h-4 w-4 transition-transform duration-300 group-hover:translate-x-5" />
                            </span>
                          </Link>
                        ))}
                        <Link
                          to="/services"
                          onClick={() => setServicesOpen(false)}
                          className="mono-label mt-1 flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-white transition-colors hover:bg-orange"
                        >
                          All services
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        </div>

                        {/* Hover preview — mockup of the highlighted service */}
                        <div
                          className="ml-2 hidden w-[320px] shrink-0 items-center lg:flex"
                          aria-hidden="true"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-beige">
                          {services.map((s, i) => (
                            <img
                              key={s.id}
                              src={s.image}
                              alt=""
                              loading="eager"
                              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
                                activeService === i
                                  ? "scale-100 opacity-100"
                                  : "scale-[1.06] opacity-0"
                              }`}
                            />
                          ))}
                          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/70 to-transparent px-4 pt-10 pb-3 text-white">
                            <span className="mono-label">
                              {String(activeService + 1).padStart(2, "0")} / 05
                            </span>
                            <span className="text-sm font-bold tracking-tight">
                              {services[activeService].title}
                            </span>
                          </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/about" className={navLink(aboutActive)}>
                About
                {aboutActive && activeDot}
              </Link>
              <Link to="/contact" className={navLink(contactActive)}>
                Contact
                {contactActive && activeDot}
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                to="/contact"
                className="hidden items-center gap-2.5 rounded-full bg-orange py-1.5 pr-1.5 pl-4 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 sm:flex"
              >
                Start a project
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white md:hidden"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-cream px-5 pt-24 pb-8 md:hidden"
            aria-label="Mobile menu"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {[
                { label: "Works", href: "/projects", sup: String(projectCount) },
              ].map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-start gap-2 border-b border-line py-4 text-5xl font-bold tracking-[-0.04em]"
                  >
                    {l.label}
                    <sup className="mono-label pt-2 text-orange">{l.sup}</sup>
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-line"
              >
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="flex w-full items-start gap-2 py-4 text-left text-5xl font-bold tracking-[-0.04em]"
                >
                  Services
                  <sup className="mono-label pt-2 text-orange">5</sup>
                  <Plus
                    className={`mt-3 ml-auto h-7 w-7 shrink-0 transition-transform duration-300 ${
                      mobileServicesOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4">
                        {services.map((s, i) => (
                          <Link
                            key={s.id}
                            to={`/services#${s.id}`}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-3 py-2.5 text-lg font-medium"
                          >
                            <span className="mono-label text-grey">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {s.title}
                            <ArrowUpRight className="ml-auto h-4 w-4 text-grey" />
                          </Link>
                        ))}
                        <Link
                          to="/services"
                          onClick={() => setMenuOpen(false)}
                          className="mono-label mt-2 inline-block text-orange"
                        >
                          All services →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {[
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.19 + i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-line py-4 text-5xl font-bold tracking-[-0.04em]"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-8 flex items-center justify-between rounded-full bg-orange py-2 pr-2 pl-6 text-base font-medium text-white"
              >
                Start a project
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div>
                  <p className="mono-label text-grey">Where</p>
                  <p className="mt-2 font-medium">
                    Chattogram, Bangladesh
                    <br />
                    Working worldwide
                  </p>
                </div>
                <div>
                  <p className="mono-label text-grey">Say hello</p>
                  <a
                    href={`mailto:${profileData.personal.email}`}
                    className="mt-2 block font-medium break-all hover:text-orange"
                  >
                    {profileData.personal.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
