import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section id="hero" className="py-12 md:py-20 max-w-container-max lg:px-margin-desktop px-margin-mobile mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
      <div className="relative z-10">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif text-on-surface leading-[1.1]">
          Capturing
          <br />
          <span className="text-primary italic">Moments</span>,
          <br />
          Creating
          <br />
          <span className="text-primary italic">Memories</span>.
        </h1>
        <p className="mt-8 text-on-surface-variant max-w-md leading-relaxed text-sm">
          Natural, timeless, and heartfelt photography that tells your story
          beautifully. Capturing the essence of life&apos;s most precious chapters.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <Link
            href="#contact"
            className="bg-primary text-white px-8 py-3.5 text-xs font-semibold uppercase tracking-widest hover:shadow-lg transition-all"
          >
            Book a Session
          </Link>
          <svg
            className="w-24 h-auto text-primary/30"
            fill="currentColor"
            viewBox="0 0 100 20"
          >
            <path
              d="M0 10 Q 25 0, 50 10 T 100 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </svg>
        </div>
      </div>

      <div className="relative">
        <div className="blob-bg w-72 h-72 -top-10 lg:-right-10" />
        <div className="relative border-[12px] border-white overflow-hidden shadow-2xl aspect-[3/3]">
          <Image
            src="/assets/hero-img.webp"
            alt="Photographer in mountains"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="absolute -top-4 -right-4 bg-white p-6 shadow-sm border border-stone-100 max-w-[140px] text-center hidden lg:block">
          <p className="font-serif italic text-sm">
            Photos that speak to your heart.
          </p>
          <div className="w-6 h-[1px] bg-primary mx-auto mt-2" />
        </div>
      </div>
    </section>
  );
}
