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
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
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

      let answered = false;
      try {
        const ctrl = new AbortController();
        const timer = window.setTimeout(() => ctrl.abort(), 20000);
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
        /* unavailable note below */
      }
      if (!answered) {
        window.setTimeout(
          () => typeOut("Chat is unavailable right now. Please reach Aiman directly:", true),
          650,
        );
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
            className="fixed right-4 bottom-4 z-[60] flex items-center gap-2.5 rounded-full bg-ink p-1.5 text-white shadow-[0_16px_40px_rgba(17,17,16,0.28)] sm:right-6 sm:bottom-6 sm:py-1.5 sm:pr-5 sm:pl-1.5"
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
            <span className="hidden text-sm font-semibold sm:inline">Ask Aiman</span>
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
            <div ref={scrollRef} className="min-h-0 flex-1 touch-pan-y space-y-4 overflow-y-auto overscroll-contain px-4 py-5 [-webkit-overflow-scrolling:touch]">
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
                      <div className="rounded-3xl rounded-tl-md border border-line/60 bg-white px-4 py-3 text-sm leading-relaxed shadow-sm [&_a]:font-semibold [&_a]:text-orange [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-4 [&_li]:list-disc [&_p]:mb-2 [&_p:last-child]:mb-0 [&_ul]:mb-2 [&_table]:block [&_table]:w-full [&_thead]:hidden [&_tbody]:block [&_tr]:mb-3 [&_tr]:block [&_tr]:rounded-2xl [&_tr]:border [&_tr]:border-line [&_tr]:bg-cream-light [&_tr]:p-3 [&_tr:last-child]:mb-0 [&_td]:block [&_td]:py-0.5 [&_td:first-child]:font-bold [&_td_a]:mr-2 [&_td_a]:mt-1 [&_td_a]:inline-block [&_td_a]:rounded-full [&_td_a]:border [&_td_a]:border-orange/40 [&_td_a]:px-2.5 [&_td_a]:py-0.5 [&_td_a]:text-xs [&_td_a]:no-underline">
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
            <div className="flex flex-nowrap gap-2 overflow-x-auto overscroll-x-contain px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {chips.map((c) => (
                <button
                  key={c.label}
                  onClick={() => send(c.q)}
                  disabled={busy}
                  className="shrink-0 whitespace-nowrap rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-orange hover:text-orange disabled:opacity-50"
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
