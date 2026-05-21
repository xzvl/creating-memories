"use client";

import { useEffect } from "react";

export default function ScrollAnimationProvider() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section"));
    const vh = window.innerHeight;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top >= vh - 80) {
        section.classList.add("will-animate");
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.disconnect();
          }
        },
        { threshold: 0, rootMargin: "0px 0px -80px 0px" }
      );

      observer.observe(section);
    });
  }, []);

  return null;
}
