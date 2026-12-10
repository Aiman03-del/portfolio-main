import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  MapPin,
} from "lucide-react";
import { profileData } from "../data/profile";
import SEO from "../components/SEO";

/* Same number and wa.me pattern as components/WhatsAppForm.tsx */
const WA_NUMBER = "8801538288739";
const EMAIL = "ausiaam83@gmail.com";

const SOCIALS = [
  { label: "GitHub", href: profileData.personal.githubUrl },
  { label: "LinkedIn", href: profileData.personal.linkedinUrl },
  { label: "Fiverr", href: "https://www.fiverr.com/aimanuddin" },
  { label: "X", href: profileData.personal.twitterUrl },
  { label: "Telegram", href: profileData.personal.telegramUrl },
] as const;

const PROJECT_TYPES = [
  "Website",
  "Web app / Development",
  "E-commerce",
  "UI/UX & redesign",
  "Care & support",
  "Job opportunity",
  "Something else",
] as const;

const BUDGETS = [
  "Under $100",
  "$100 – $300",
  "$300 – $500",
  "$500 – $1,000",
  "$1,000+",
  "Not sure yet",
] as const;

const BUDGET_HINTS: Record<string, string> = {
  "Under $100": "Small fix or simple page",
  "$100 – $300": "Landing page or small website",
  "$300 – $500": "Business website",
  "$500 – $1,000": "Larger website or web app",
  "$1,000+": "Custom, bigger project",
  "Not sure yet": "We can work it out together",
};

const inputClass =
  "w-full rounded-2xl border border-line bg-white px-5 py-3.5 text-sm text-ink transition-colors outline-none placeholder:text-grey focus:border-orange";
const labelClass = "mono-label mb-2 block text-grey";

function CustomSelect({
  id,
  value,
  options,
  hints,
  onChange,
}: {
  id: string;
  value: string;
  options: readonly string[];
  hints?: Record<string, string>;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = Math.max(0, options.indexOf(value));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    optionRefs.current[selectedIndex]?.focus();
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, selectedIndex]);

  const choose = (option: string) => {
    onChange(option);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      setOpen(true);
      return;
    }
    if (!open) return;
    const current = optionRefs.current.findIndex(
      (el) => el === document.activeElement,
    );
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next =
        (Math.max(current, 0) + step + options.length) % options.length;
      optionRefs.current[next]?.focus();
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      optionRefs.current[event.key === "Home" ? 0 : options.length - 1]?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      onKeyDown={onKeyDown}
      className={`relative ${open ? "z-40" : "z-10"}`}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        onClick={() => setOpen((v) => !v)}
        className={`group flex min-h-[54px] w-full items-center gap-3 rounded-2xl border bg-white py-2 pr-2 pl-4 text-left shadow-[0_1px_0_rgba(17,17,16,0.04)] transition-all duration-200 outline-none hover:-translate-y-px hover:border-orange/70 hover:shadow-[0_10px_28px_rgba(17,17,16,0.08)] focus-visible:border-orange focus-visible:ring-4 focus-visible:ring-orange/15 ${
          open
            ? "border-orange ring-4 ring-orange/15"
            : "border-line"
        }`}
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-ink">
            {value}
          </span>
          {hints?.[value] && (
            <span className="mt-0.5 block truncate text-xs text-grey">
              {hints[value]}
            </span>
          )}
        </span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            open
              ? "rotate-180 bg-orange text-white"
              : "bg-ink text-white group-hover:bg-orange"
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <div
        id={`${id}-listbox`}
        role="listbox"
        aria-labelledby={id}
        className={`absolute top-[calc(100%+10px)] right-0 left-0 origin-top rounded-[1.35rem] border border-line bg-[#fffdf8] p-1.5 shadow-[0_28px_70px_rgba(17,17,16,0.22)] transition-all duration-200 ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-1.5 scale-[0.98] opacity-0"
        }`}
      >
        {options.map((option, index) => {
          const selected = option === value;
          return (
            <button
              key={option}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              type="button"
              role="option"
              aria-selected={selected}
              tabIndex={open ? 0 : -1}
              onClick={() => choose(option)}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-orange/50 ${
                selected
                  ? "bg-ink text-white"
                  : "text-ink hover:bg-beige/70 focus:bg-beige/70"
              }`}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">
                  {option}
                </span>
                {hints?.[option] && (
                  <span
                    className={`mt-0.5 block truncate text-xs ${
                      selected ? "text-white/65" : "text-grey"
                    }`}
                  >
                    {hints[option]}
                  </span>
                )}
              </span>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all ${
                  selected
                    ? "scale-100 bg-orange text-white opacity-100"
                    : "scale-75 border border-line text-transparent opacity-60"
                }`}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Contact() {
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGETS[5]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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

  const compose = () =>
    [
      `Hi Aiman, I'm ${name.trim()}.`,
      "",
      `Project type: ${projectType}`,
      `Budget: ${budget}`,
      "",
      message.trim(),
      "",
      `Reply to: ${email.trim()}`,
    ].join("\n");

  const validate = () => {
    if (!name.trim()) return "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return "Please add a valid email so I can reply.";
    if (!message.trim()) return "Please write a few lines about your project.";
    return "";
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const problem = validate();
    setError(problem);
    if (problem) return;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(compose())}`;
    window.open(url, "_blank");
  };

  const handleEmailInstead = () => {
    const problem = validate();
    setError(problem);
    if (problem) return;
    const subject = encodeURIComponent(`${projectType} — enquiry from ${name.trim()}`);
    const body = encodeURIComponent(compose());
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-5">
      <SEO
        title="Contact"
        name="Aiman Uddin Siam"
        description="Contact Aiman Uddin Siam — junior full-stack developer in Chattogram, Bangladesh, open to remote junior roles and freelance web projects."
      />
      <section className="px-2 pt-32 pb-24 sm:px-4 sm:pb-32">
        {/* ---------- Hero ---------- */}
        <motion.div {...rise(0)}>
          <p className="mono-label text-orange-dark">— Contact · Let&rsquo;s talk</p>
          <h1 className="font-display mt-3 text-[clamp(4.5rem,15vw,13rem)] leading-[0.85] font-extrabold tracking-[-0.01em] uppercase">
            Say hello<span className="text-orange">.</span>{" "}
            <span className="text-grey">Let&rsquo;s build.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            A website, a web app, a redesign — or a junior role on your team.
            Tell me what you are working on and I will reply with honest next
            steps.
          </p>
        </motion.div>

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* ---------- Left: details ---------- */}
          <motion.div {...rise(1)} className="flex flex-col gap-6">
            <div className="rounded-[2rem] bg-ink p-8 text-white sm:p-10">
              <p className="mono-label flex items-center gap-2.5 text-white/70">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
                </span>
                Available for new projects
              </p>
              <p className="mt-5 leading-relaxed text-white/85">
                Open to freelance projects and remote junior roles. I usually
                reply within a day.
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-7 inline-flex max-w-full items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-medium break-all text-ink transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {EMAIL}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
              <p className="mono-label mt-8 flex items-center gap-2 text-white/60">
                <MapPin className="h-3.5 w-3.5 text-orange" />
                Chattogram, Bangladesh · Working worldwide, remote
              </p>
            </div>

            <div className="rounded-[2rem] bg-cream-light p-8 sm:p-10">
              <p className="mono-label text-grey">Elsewhere</p>
              <div className="mt-4 flex flex-col">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-line py-4 last:border-b-0"
                  >
                    <span className="text-2xl font-bold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-orange">
                      {s.label}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ---------- Right: form ---------- */}
          <motion.form
            {...rise(2)}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[2rem] bg-cream-light p-8 sm:p-10"
          >
            <p className="mono-label text-orange-dark">— Project enquiry</p>
            <h2 className="font-display mt-3 text-5xl leading-[0.9] font-extrabold uppercase sm:text-6xl">
              Tell me <span className="text-grey">about it</span>
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Your name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Your email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-type" className={labelClass}>
                  Project type
                </label>
                <CustomSelect
                  id="contact-type"
                  value={projectType}
                  options={PROJECT_TYPES}
                  onChange={setProjectType}
                />
              </div>
              <div>
                <label htmlFor="contact-budget" className={labelClass}>
                  Budget
                </label>
                <CustomSelect
                  id="contact-budget"
                  value={budget}
                  options={BUDGETS}
                  hints={BUDGET_HINTS}
                  onChange={setBudget}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className={labelClass}>
                  About your project *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What are you building? What does it need to do, and when do you need it?"
                  className={`${inputClass} resize-y rounded-3xl`}
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-5 text-sm font-medium text-orange-dark">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                Send via WhatsApp
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={handleEmailInstead}
                className="inline-flex items-center gap-3 rounded-full border border-ink/25 py-1.5 pr-1.5 pl-5 text-sm font-medium transition-transform hover:-translate-y-0.5"
              >
                Send by email instead
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange text-white">
                  <Mail className="h-4 w-4" />
                </span>
              </button>
            </div>
            <p className="mt-5 text-sm text-grey">
              The form opens WhatsApp (or your email app) with your message
              filled in — nothing is sent until you press send there.
            </p>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
