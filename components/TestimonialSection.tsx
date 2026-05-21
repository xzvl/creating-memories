"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const testimonials = [
  {
    quote:
      "Lani has an incredible eye for detail and emotion. Our photos feel so natural and full of life.",
    author: "Sarah & Daniel",
    session: "Wedding",
  },
  {
    quote:
      "Working with Lani was the best decision we made for our special day. Every shot is absolutely breathtaking.",
    author: "Michael & Emma",
    session: "Engagement",
  },
  {
    quote:
      "She captured moments I didn't even know were happening. Our family portraits are truly timeless.",
    author: "The Rodriguez Family",
    session: "Family Portrait",
  },
];

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const transitioning = useRef(false);

  const goTo = useCallback((index: number) => {
    if (transitioning.current || index === current) return;
    transitioning.current = true;
    setVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setVisible(true);
      transitioning.current = false;
    }, 280);
  }, [current]);

  const goNext = useCallback(() => {
    goTo((current + 1) % testimonials.length);
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + testimonials.length) % testimonials.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setTimeout(goNext, 5500);
    return () => clearTimeout(timer);
  }, [current, goNext]);

  const t = testimonials[current];

  return (
    <section
      id="testimonial"
      className="bg-surface-container-low py-20 border-y border-outline-variant/10 text-center"
    >
      <div className="max-w-2xl mx-auto lg:px-margin-desktop px-margin-mobile">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
          Kind Words
        </span>

        <div className="relative mt-8 min-h-[200px] flex items-center justify-center">
          <blockquote
            className={`w-full transition-all duration-[280ms] ease-in-out ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <p className="text-2xl md:text-3xl font-serif italic text-on-surface leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-6 text-xs tracking-widest uppercase text-on-surface-variant font-medium">
              — {t.author}
              <span className="ml-2 text-primary/50 normal-case tracking-wider font-normal">
                · {t.session}
              </span>
            </footer>
          </blockquote>
        </div>

        <div className="flex justify-center items-center gap-5 mt-8">
          <button
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="w-8 h-8 border border-outline-variant/40 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/30 transition-all duration-200"
          >
            <svg
              viewBox="0 0 16 16"
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 12L6 8l4-4" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-5 h-2 bg-primary"
                    : "w-2 h-2 bg-primary/25 hover:bg-primary/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            aria-label="Next testimonial"
            className="w-8 h-8 border border-outline-variant/40 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/30 transition-all duration-200"
          >
            <svg
              viewBox="0 0 16 16"
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 12l4-4-4-4" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
