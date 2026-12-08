import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Minus, Mail, MessageCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { profileData } from "../data/profile";

interface ChatMessage {
  role: "user" | "model";
  text: string;
  time: string;
  actions?: boolean; // show email / WhatsApp buttons
}

const EMAIL = profileData.personal.email;
const WHATSAPP = "https://wa.me/8801538288739";
const now = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

type Lang = "en" | "bn" | "banglish";
function detectLang(t: string): Lang {
  if (/[\u0980-\u09FF]/.test(t)) return "bn";
  if (
    /\b(kemon|ki|ache|dam|koto|kaj|jogajog|banate|chai|lagbe|hobe|bolen|janen|apni|tumi|valo|dhonnobad|assalamu)\b/i.test(
      t,
    )
  )
    return "banglish";
  return "en";
}

const projectList = profileData.projects
  .slice(0, 6)
  .map((p) => `- [${p.title}](/projects/${p.id}) — ${p.category}`)
  .join("\n");

function localAnswer(raw: string): { text: string; actions?: boolean } {
  const t = raw.toLowerCase();
  const lang = detectLang(raw);
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  // Specific project by name
  const proj = profileData.projects.find(
    (p) =>
      t.includes(p.title.toLowerCase()) ||
      t.includes(p.id.replace(/-/g, " ")) ||
      t.includes(p.id),
  );
  if (proj) {
    const live = proj.demoUrl ? `\n\n[Live site](${proj.demoUrl})` : "";
    const code = proj.githubUrl ? ` · [GitHub](${proj.githubUrl})` : "";
    return {
      text: `**${proj.title}** — ${proj.category}\n\n${proj.fullDescription}\n\nBuilt with ${proj.techStack.join(", ")}.\n\n[View project page](/projects/${proj.id})${live}${code}`,
    };
  }

  if (has("price", "pricing", "cost", "charge", "rate", "budget", "dam", "koto", "দাম", "খরচ", "কত")) {
    const body =
      lang === "bn"
        ? "প্যাকেজ সাধারণত এমন:\n\n- **ল্যান্ডিং পেজ / ছোট ওয়েবসাইট** — $80 থেকে\n- **বিজনেস ওয়েবসাইট** — $150 থেকে\n- **ওয়েব অ্যাপ (অ্যাকাউন্ট, ড্যাশবোর্ডসহ)** — $250 থেকে\n- **বাগ ফিক্স** — $30 থেকে\n\nসঠিক দাম কাজের উপর নির্ভর করে। প্রজেক্টের কথা বললে Aiman নিজে সঠিক quote দেবে।"
        : lang === "banglish"
          ? "Package gulo emon:\n\n- **Landing page / choto website** — $80 theke\n- **Business website** — $150 theke\n- **Web app (account, dashboard soho)** — $250 theke\n- **Bug fix** — $30 theke\n\nExact dam kajer upor depend kore. Project niye bolle Aiman nije sothik quote dibe."
          : "Typical starting packages:\n\n- **Landing page / small website** — from $80\n- **Business website** — from $150\n- **Web app (accounts, dashboard, database)** — from $250\n- **Bug fixes** — from $30\n\nThe exact price depends on the scope. Tell Aiman about your project and he will quote honestly before any work starts.";
    return { text: body, actions: true };
  }

  if (has("service", "offer", "build", "website ban", "banate", "সার্ভিস", "বানাতে", "কি কি কাজ")) {
    return {
      text:
        (lang === "en"
          ? "Aiman offers five services:\n\n1. [Websites](/services#websites)\n2. [Web apps / Development](/services#development)\n3. [E-commerce](/services#ecommerce)\n4. [UI/UX & redesign](/services#ui-ux)\n5. [Care & support](/services#care)\n\nEach service page shows related live work, so you can see exactly what you would get."
          : lang === "bn"
            ? "Aiman পাঁচটা সার্ভিস দেয়:\n\n1. [Websites](/services#websites)\n2. [Web apps / Development](/services#development)\n3. [E-commerce](/services#ecommerce)\n4. [UI/UX & redesign](/services#ui-ux)\n5. [Care & support](/services#care)\n\nপ্রতিটা সার্ভিস পেজে লাইভ কাজের উদাহরণ আছে।"
            : "Aiman 5 ta service dey:\n\n1. [Websites](/services#websites)\n2. [Web apps / Development](/services#development)\n3. [E-commerce](/services#ecommerce)\n4. [UI/UX & redesign](/services#ui-ux)\n5. [Care & support](/services#care)\n\nProtita service page e live kajer example ache."),
    };
  }

  if (has("project", "work", "portfolio", "প্রজেক্ট", "কাজ", "kaj")) {
    return {
      text:
        (lang === "bn"
          ? `Aiman-এর ${profileData.projects.length}টা লাইভ প্রজেক্ট আছে। সেরা কয়েকটা:\n\n${projectList}\n\n[সব প্রজেক্ট দেখুন](/projects)`
          : lang === "banglish"
            ? `Aiman er ${profileData.projects.length}ta live project ache. Valo koyekta:\n\n${projectList}\n\n[Shob project dekhun](/projects)`
            : `Aiman has ${profileData.projects.length} live projects. Highlights:\n\n${projectList}\n\n[See all work](/projects)`),
    };
  }

  if (has("experience", "intern", "navy", "growthly", "avihire", "background", "অভিজ্ঞতা", "ইন্টার্ন")) {
    return {
      text:
        lang === "bn"
          ? "Aiman Growthly IT-তে পেইড ওয়েব ডেভেলপার ইন্টার্নশিপ করেছে (Aug 2025 – Jan 2026), জার্মান-ভিত্তিক টিমের সাথে। সেখানে ৪ জনের টিমে [AviHire](/projects/avihire) বানিয়েছে — তার অংশ ছিল job board আর employer dashboard। এর আগে সে বাংলাদেশ নৌবাহিনীতে ছিল (Dec 2021 – Apr 2024)।"
          : "Aiman completed a paid web developer internship at Growthly IT (Aug 2025 – Jan 2026) with a German-based team. There he worked in a 4-person team on [AviHire](/projects/avihire) — his part was the job board and the employer dashboard. Before that, he served in the Bangladesh Navy (Dec 2021 – Apr 2024).",
    };
  }

  if (has("stack", "tech", "skill", "react", "next", "typescript", "স্কিল")) {
    return {
      text: `Aiman's main stack:\n\n- **Frontend:** ${profileData.skills.frontend.join(", ")}\n- **Backend:** ${profileData.skills.backend.join(", ")}\n- **Database:** ${profileData.skills.database.join(", ")}\n- **Tools:** ${profileData.skills.tools.join(", ")}`,
    };
  }

  if (has("hire", "contact", "email", "whatsapp", "phone", "যোগাযোগ", "jogajog", "available", "availability", "remote", "job")) {
    return {
      text:
        lang === "bn"
          ? `Aiman এখন remote কাজের জন্য available — ফ্রিল্যান্স প্রজেক্ট আর junior role দুটোই। Chattogram, Bangladesh থেকে worldwide কাজ করে।\n\nসবচেয়ে দ্রুত উত্তর পাবেন WhatsApp বা email-এ:`
          : lang === "banglish"
            ? "Aiman ekhon remote kajer jonno available — freelance project ar junior role dutai. Chattogram theke worldwide kaj kore.\n\nShobcheye fast reply paben WhatsApp ba email e:"
            : "Aiman is available now for remote work — freelance projects and junior roles. He is based in Chattogram, Bangladesh and works worldwide.\n\nFastest way to reach him:",
      actions: true,
    };
  }

  if (has("hello", "hi", "hey", "assalamu", "হাই", "হ্যালো", "kemon")) {
    return {
      text:
        lang === "bn"
          ? "ওয়ালাইকুম আসসালাম! আমি Aiman-এর AI assistant। তার প্রজেক্ট, সার্ভিস, দাম বা অভিজ্ঞতা নিয়ে যেকোনো প্রশ্ন করুন।"
          : lang === "banglish"
            ? "Walaikum assalam! Ami Aiman er AI assistant. Tar project, service, dam ba experience niye jekono proshno korun."
            : "Hi there! I'm Aiman's AI assistant. Ask me about his projects, services, pricing or experience.",
    };
  }

  if (has("who", "about", "aimam", "aimam", "aiman", "কে", "সম্পর্কে")) {
    return {
      text: `${profileData.personal.bio}\n\n[More about Aiman](/about)`,
    };
  }

  return {
    text:
      lang === "bn"
        ? "ভালো প্রশ্ন! এটা নিয়ে Aiman নিজে সবচেয়ে ভালো বলতে পারবে। আপনি চাইলে তার [প্রজেক্ট](/projects), [সার্ভিস ও দাম](/services) বা [অভিজ্ঞতা](/about) নিয়ে জিজ্ঞেস করতে পারেন — অথবা সরাসরি যোগাযোগ করুন:"
        : lang === "banglish"
          ? "Valo proshno! Eta niye Aiman nije shobcheye valo bolte parbe. Apni chaile tar [project](/projects), [service o dam](/services) ba [experience](/about) niye jiggesh korte paren — othoba direct jogajog korun:"
          : "Good question — Aiman himself can answer that best. You can ask me about his [projects](/projects), [services & pricing](/services) or [experience](/about), or reach him directly:",
    actions: true,
  };
}

const chips = [
  { label: "Projects", q: "Show me Aiman's projects" },
  { label: "Services & pricing", q: "What services and pricing do you offer?" },
  { label: "Experience", q: "What is Aiman's experience?" },
  { label: "Hire Aiman", q: "How can I hire Aiman?" },
];

export default function Chatbot() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(
    () =>
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("chat") === "open" || window.location.hash === "#chat-open",
  );
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Hi! I'm Aiman's AI assistant. Ask me about his projects, services, pricing or experience — English, বাংলা or Banglish, all fine.",
      time: now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Deep-link: ?chat=open opens the panel (also used for screenshots)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search || location.search);
    if (q.get("chat") === "open" || window.location.hash === "#chat-open") setIsOpen(true);
  }, [location.search]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, busy, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const typeOut = useCallback((full: string, actions?: boolean) => {
    setMessages((prev) => [...prev, { role: "model", text: "", time: now(), actions }]);
    let i = 0;
    const step = Math.max(2, Math.round(full.length / 90));
    const iv = window.setInterval(() => {
      i = Math.min(full.length, i + step);
      const slice = full.slice(0, i);
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = { ...next[next.length - 1], text: slice };
        return next;
      });
      if (i >= full.length) {
        window.clearInterval(iv);
        setBusy(false);
      }
    }, 16);
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      setInput("");
      setBusy(true);
      setMessages((prev) => [...prev, { role: "user", text, time: now() }]);

      // Try the API route first (short timeout); local knowledge is the
      // always-available fallback so the chat never dead-ends.
      let answered = false;
      try {
        const ctrl = new AbortController();
        const timer = window.setTimeout(() => ctrl.abort(), 7000);
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            history: messages.map((m) => ({ role: m.role, text: m.text })),
          }),
          signal: ctrl.signal,
        });
        window.clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          if (data?.text) {
            answered = true;
            window.setTimeout(() => typeOut(String(data.text)), 500);
          }
        }
      } catch {
        /* fall through to local */
      }
      if (!answered) {
        const local = localAnswer(text);
        window.setTimeout(() => typeOut(local.text, local.actions), 650);
      }
    },
    [busy, messages, typeOut],
  );

  return (
    <>
      {/* Launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 12 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsOpen(true)}
            aria-label="Ask Aiman — open chat"
            className="fixed right-5 bottom-5 z-[60] flex items-center gap-2.5 rounded-full bg-ink py-1.5 pr-5 pl-1.5 text-white shadow-[0_16px_40px_rgba(17,17,16,0.28)] sm:right-6 sm:bottom-6"
          >
            <span className="relative">
              <img
                src="/photos/suit.jpg"
                alt=""
                className="h-10 w-10 rounded-full object-cover object-top"
              />
              <span className="absolute right-0 bottom-0 flex h-3 w-3">
                <span className="absolute h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
                <span className="relative h-3 w-3 rounded-full border-2 border-ink bg-green-500" />
              </span>
            </span>
            <span className="text-sm font-semibold">Ask Aiman</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col overflow-hidden bg-cream-light shadow-[0_28px_80px_rgba(17,17,16,0.30)] sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[600px] sm:max-h-[calc(100dvh-3rem)] sm:w-[400px] sm:rounded-[1.75rem] sm:border sm:border-line/70"
            role="dialog"
            aria-label="Chat with Aiman's AI assistant"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-ink px-5 py-4 text-white">
              <span className="relative shrink-0">
                <img
                  src="/photos/suit.jpg"
                  alt="Aiman Uddin Siam"
                  className="h-11 w-11 rounded-full object-cover object-top"
                />
                <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-ink bg-green-500" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold tracking-tight">Aiman&apos;s AI assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-white/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  Online — replies instantly
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Minimize chat"
                className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Minus className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
              {messages.map((msg, i) =>
                msg.role === "user" ? (
                  <div key={i} className="flex flex-col items-end">
                    <div className="max-w-[85%] rounded-3xl rounded-br-md bg-ink px-4 py-3 text-sm leading-relaxed text-white">
                      {msg.text}
                    </div>
                    <span className="mt-1 pr-1 font-mono text-[10px] text-grey">{msg.time}</span>
                  </div>
                ) : (
                  <div key={i} className="flex items-start gap-2.5">
                    <img
                      src="/photos/suit.jpg"
                      alt=""
                      className="mt-1 h-8 w-8 shrink-0 rounded-full object-cover object-top"
                    />
                    <div className="min-w-0 max-w-[85%]">
                      <div className="rounded-3xl rounded-tl-md border border-line/60 bg-white px-4 py-3 text-sm leading-relaxed shadow-sm [&_a]:font-semibold [&_a]:text-orange [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-4 [&_li]:list-disc [&_p]:mb-2 [&_p:last-child]:mb-0 [&_ul]:mb-2">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            a: ({ href, children }) =>
                              href?.startsWith("/") ? (
                                <Link to={href} onClick={() => setIsOpen(false)}>
                                  {children}
                                </Link>
                              ) : (
                                <a href={href} target="_blank" rel="noreferrer">
                                  {children}
                                </a>
                              ),
                          }}
                        >
                          {msg.text || "…"}
                        </ReactMarkdown>
                      </div>
                      {msg.actions && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          <a
                            href={`mailto:${EMAIL}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-orange px-3.5 py-1.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                          >
                            <Mail className="h-3.5 w-3.5" /> Email Aiman
                          </a>
                          <a
                            href={WHATSAPP}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                          >
                            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                          </a>
                        </div>
                      )}
                      <span className="mt-1 block pl-1 font-mono text-[10px] text-grey">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ),
              )}

              {busy && messages[messages.length - 1]?.role === "user" && (
                <div className="flex items-start gap-2.5">
                  <img
                    src="/photos/suit.jpg"
                    alt=""
                    className="mt-1 h-8 w-8 shrink-0 rounded-full object-cover object-top"
                  />
                  <div className="flex items-center gap-1.5 rounded-3xl rounded-tl-md border border-line/60 bg-white px-4 py-3.5 shadow-sm">
                    {[0, 150, 300].map((d) => (
                      <span
                        key={d}
                        className="h-2 w-2 animate-bounce rounded-full bg-orange"
                        style={{ animationDelay: `${d}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Suggestion chips */}
            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {chips.map((c) => (
                <button
                  key={c.label}
                  onClick={() => send(c.q)}
                  disabled={busy}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-orange hover:text-orange disabled:opacity-50"
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-line/70 bg-white px-4 py-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, pricing…"
                aria-label="Type your message"
                className="min-w-0 flex-1 rounded-full border border-line bg-cream-light px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-grey focus:border-orange"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-white transition-transform hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
