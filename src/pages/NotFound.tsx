import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-5">
      <SEO
        title="Page not found"
        name="Aiman Uddin Siam"
        description="This page does not exist on Aiman Uddin Siam's portfolio. Browse his projects, services and contact details instead."
        noindex
      />
      <section className="px-2 pt-36 pb-32 sm:px-4">
        <p className="mono-label text-orange-dark">— 404</p>
        <h1 className="mt-4 text-6xl font-bold tracking-[-0.04em] sm:text-7xl">
          Page not found
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
          The link may be broken, or the page may have moved. Head back home
          or browse the work instead.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
        >
          Back to home
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
            <ArrowLeft className="h-4 w-4" />
          </span>
        </Link>
      </section>
    </div>
  );
}
