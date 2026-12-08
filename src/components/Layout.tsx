import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Chatbot from "./Chatbot";
import BackToTop from "./BackToTop";
import SEO from "./SEO";
import ResumeModal from "./ResumeModal";
import DemoModal from "./DemoModal";
import CustomCursor from "./CustomCursor";
import Loader from "./Loader";

gsap.registerPlugin(ScrollTrigger);

const HEADER_OFFSET = -92; // fixed pill header height + breathing room

export default function Layout() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement>(null);
  const pageWrapRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const firstRender = useRef(true);
  const transitioningRef = useRef(false);
  // Latest navigate/scroll helpers for the click interceptor (bound once).
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;

  // Lenis smooth scrolling, synced with ScrollTrigger
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToEl = (el: Element, immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, {
        offset: HEADER_OFFSET,
        immediate,
        duration: immediate ? 0 : 1.1,
      });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
      window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
    }
  };
  const scrollToElRef = useRef(scrollToEl);
  scrollToElRef.current = scrollToEl;

  // Same-page anchor links (#work etc.) with Lenis-friendly smooth scroll
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.querySelector(url.hash);
      if (!el) return;
      e.preventDefault();
      scrollToElRef.current(el);
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Reference page transition — clone-snapshot method, matching
  // ashishtewari.in exactly: the OLD page sinks (scale .94,
  // translateY -4%, opacity .35, .9s cubic-bezier(.7,0,.25,1))
  // WHILE the NEW page rises over it (translateY 100% -> 0, rounded
  // top corners 40px -> 18px -> 0, .9s cubic-bezier(.7,0,.2,1)),
  // black #0e0e0e behind both. Both run SIMULTANEOUSLY — the new
  // route is mounted and ready before it starts rising.
  // Header/chat/cursor live outside the page wrapper, so they are
  // unaffected. WAAPI is used for the exact cubic-bezier easings.
  useEffect(() => {
    const runTransition = (to: string, targetHash: string) => {
      const wrap = pageWrapRef.current;
      const backdrop = backdropRef.current;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced || !wrap || !backdrop) {
        navigateRef.current(to);
        return;
      }
      if (transitioningRef.current) return;
      transitioningRef.current = true;
      lenisRef.current?.stop();

      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // 1. Snapshot the current page as a fixed clone, preserving
      //    the exact scroll position the user is looking at.
      const cloneInner = wrap.cloneNode(true) as HTMLDivElement;
      cloneInner.removeAttribute("id");
      cloneInner.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      // Copy live canvas bitmaps (hero head-turn) — cloneNode blanks them.
      const srcCanvases = wrap.querySelectorAll("canvas");
      const dstCanvases = cloneInner.querySelectorAll("canvas");
      srcCanvases.forEach((src, i) => {
        const dst = dstCanvases[i];
        if (!dst) return;
        dst.width = src.width;
        dst.height = src.height;
        try {
          dst.getContext("2d")?.drawImage(src, 0, 0);
        } catch {
          /* tainted canvas — leave blank */
        }
      });
      // Copy form values so inputs don't flash empty in the clone.
      const srcFields = wrap.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input, textarea, select");
      const dstFields = cloneInner.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input, textarea, select");
      srcFields.forEach((src, i) => {
        const dst = dstFields[i];
        if (dst) dst.value = src.value;
      });
      cloneInner.style.transform = `translateY(${-scrollY}px)`;

      const clone = document.createElement("div");
      clone.setAttribute("aria-hidden", "true");
      clone.inert = true;
      Object.assign(clone.style, {
        position: "fixed",
        inset: "0",
        zIndex: "2",
        overflow: "hidden",
        pointerEvents: "none",
        background: "#f4f1ea",
        willChange: "transform, opacity",
      } satisfies Partial<CSSStyleDeclaration>);
      clone.appendChild(cloneInner);
      document.body.appendChild(clone);

      // Black backdrop behind the clone; new page above the clone.
      backdrop.style.opacity = "1";
      backdrop.style.pointerEvents = "auto";
      wrap.style.position = "relative";
      wrap.style.zIndex = "3";
      wrap.style.overflow = "clip";
      wrap.style.willChange = "transform";
      document.documentElement.style.overflow = "hidden";

      // 2. Mount the new route immediately (flushSync so it is fully
      //    rendered/ready), position scroll, park it below viewport.
      flushSync(() => navigateRef.current(to));
      if (targetHash) {
        const el = document.querySelector(targetHash);
        if (el) scrollToElRef.current(el, true);
        else window.scrollTo(0, 0);
      } else {
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      }
      wrap.style.transform = `translateY(${vh}px)`;
      wrap.style.borderTopLeftRadius = "40px";
      wrap.style.borderTopRightRadius = "40px";

      // 3. Animate BOTH at once, .9s, reference easings.
      const sink = clone.animate(
        [
          { transform: "translateY(0) scale(1)", opacity: 1 },
          { transform: "translateY(-4%) scale(0.94)", opacity: 0.35 },
        ],
        { duration: 900, easing: "cubic-bezier(.7,0,.25,1)", fill: "forwards" },
      );
      const rise = wrap.animate(
        [
          {
            transform: `translateY(${vh}px)`,
            borderTopLeftRadius: "40px",
            borderTopRightRadius: "40px",
          },
          {
            transform: `translateY(${vh * 0.3}px)`,
            borderTopLeftRadius: "18px",
            borderTopRightRadius: "18px",
            offset: 0.7,
          },
          {
            transform: "translateY(0)",
            borderTopLeftRadius: "0px",
            borderTopRightRadius: "0px",
          },
        ],
        { duration: 900, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" },
      );

      // 4. Cleanup.
      Promise.allSettled([sink.finished, rise.finished]).then(() => {
        clone.remove();
        wrap.style.transform = "";
        wrap.style.borderTopLeftRadius = "";
        wrap.style.borderTopRightRadius = "";
        wrap.style.overflow = "";
        wrap.style.willChange = "";
        wrap.style.zIndex = "";
        backdrop.style.opacity = "0";
        backdrop.style.pointerEvents = "none";
        document.documentElement.style.overflow = "";
        lenisRef.current?.start();
        transitioningRef.current = false;
        ScrollTrigger.refresh();
      });
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      if (a.hasAttribute("data-no-transition")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const samePage = url.pathname === window.location.pathname;
      if (samePage && url.hash) return; // anchor smooth-scroll handler
      if (samePage && !url.search) return; // already here
      e.preventDefault();
      runTransition(url.pathname + url.search + url.hash, url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Route change scroll handling for non-intercepted navigation
  // (back/forward, programmatic): anchors scroll to section, other
  // routes start at top. Intercepted clicks already positioned the
  // scroll mid-transition; repeating it here is harmless.
  useEffect(() => {
    if (hash) {
      let tries = 0;
      const attempt = () => {
        const el = document.querySelector(hash);
        if (el) {
          if (!transitioningRef.current) scrollToElRef.current(el, firstRender.current);
        } else if (tries++ < 20) {
          requestAnimationFrame(attempt);
        }
      };
      requestAnimationFrame(attempt);
    } else if (!firstRender.current && !transitioningRef.current) {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    }
    firstRender.current = false;
    // GA4 pageview (only when GA_MEASUREMENT_ID is set in index.html)
    const w = window as Window & {
      GA_MEASUREMENT_ID?: string;
      gtag?: (...args: unknown[]) => void;
    };
    if (w.GA_MEASUREMENT_ID && typeof w.gtag === "function") {
      w.gtag("event", "page_view", {
        page_path: pathname + hash,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 650);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <SEO title="Junior Full-Stack Developer" name="Aiman Uddin Siam" />
      <Navbar />
      {/* Black backdrop behind the sinking/rising page */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[#0e0e0e] opacity-0"
      />
      <div ref={pageWrapRef} className="relative z-[2] flex flex-1 flex-col bg-cream">
        <main ref={mainRef} className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <Chatbot />
      <BackToTop />
      <ResumeModal />
      <DemoModal />
      <CustomCursor />
      <Loader />
    </div>
  );
}
