"use client";

import { useState } from "react";
import Image from "next/image";

const filters = ["All", "Wedding", "Jollibee Party", "Birthday Party", "Debut", "Personal"];

const galleryItems = [
  {
    id: "debut-1",
    filterKey: "Debut",
    label: "Debut",
    title: "Nicole's 18th Birthday",
    src: "/assets/gallery-1.jpg",
    alt: "Nicole's 18th Birthday",
  },
  {
    id: "debut-2",
    filterKey: "Debut",
    label: "Debut",
    title: "Nicole's 18th Birthday",
    src: "/assets/gallery-2.jpg",
    alt: "Nicole's 18th Birthday",
  },
  {
    id: "debut-3",
    filterKey: "Debut",
    label: "Debut",
    title: "Nicole's 18th Birthday",
    src: "/assets/gallery-3.jpg",
    alt: "Nicole's 18th Birthday",
  },
  {
    id: "debut-4",
    filterKey: "Debut",
    label: "Debut",
    title: "Nicole's 18th Birthday",
    src: "/assets/gallery-4.jpg",
    alt: "Nicole's 18th Birthday",
  },
  {
    id: "debut-5",
    filterKey: "Debut",
    label: "Debut",
    title: "Nicole's 18th Birthday",
    src: "/assets/gallery-5.jpg",
    alt: "Nicole's 18th Birthday",
  },
  {
    id: "birthday-1",
    filterKey: "Birthday Party",
    label: "Birthday Party",
    title: "Birthday Party",
    src: "/assets/gallery-6.jpg",
    alt: "Birthday Party",
  },
  {
    id: "wedding-1",
    filterKey: "Wedding",
    label: "Wedding",
    title: "Wedding Celebration",
    src: "/assets/gallery-7.jpg",
    alt: "Wedding Celebration",
  },
  {
    id: "debut-6",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-8.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
  {
    id: "debut-7",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-9.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
  {
    id: "debut-8",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-10.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
  {
    id: "wedding-2",
    filterKey: "Wedding",
    label: "Wedding",
    title: "Wedding Celebration",
    src: "/assets/gallery-11.jpg",
    alt: "Wedding Celebration",
  },
  {
    id: "debut-9",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-12.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
  {
    id: "wedding-3",
    filterKey: "Wedding",
    label: "Wedding",
    title: "Wedding Celebration",
    src: "/assets/gallery-13.jpg",
    alt: "Wedding Celebration",
  },
  {
    id: "debut-10",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-14.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
  {
    id: "personal-1",
    filterKey: "Personal",
    label: "Personal",
    title: "Photography Journey",
    src: "/assets/gallery-15.jpg",
    alt: "Photography Journey",
  },
  {
    id: "debut-11",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-16.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
  {
    id: "wedding-4",
    filterKey: "Wedding",
    label: "Wedding",
    title: "Wedding Celebration",
    src: "/assets/gallery-17.jpg",
    alt: "Wedding Celebration",
  },
  {
    id: "jollibee-2",
    filterKey: "Jollibee Party",
    label: "Jollibee Party",
    title: "Jollibee Party",
    src: "/assets/gallery-18.jpg",
    alt: "Jollibee Party",
  },
  {
    id: "debut-12",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-19.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
  {
    id: "debut-13",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-20.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
  {
    id: "personal-2",
    filterKey: "Personal",
    label: "Personal",
    title: "Photography Journey",
    src: "/assets/gallery-21.jpg",
    alt: "Photography Journey",
  },
  {
    id: "jollibee-3",
    filterKey: "Jollibee Party",
    label: "Jollibee Party",
    title: "Jollibee Party",
    src: "/assets/gallery-22.jpg",
    alt: "Jollibee Party",
  },
  {
    id: "personal-3",
    filterKey: "Personal",
    label: "Personal",
    title: "Photography Journey",
    src: "/assets/gallery-23.jpg",
    alt: "Photography Journey",
  },
  {
    id: "personal-4",
    filterKey: "Personal",
    label: "Personal",
    title: "Photography Journey",
    src: "/assets/gallery-24.jpg",
    alt: "Photography Journey",
  },
  {
    id: "personal-5",
    filterKey: "Personal",
    label: "Personal",
    title: "Quiet Solitude",
    src: "/assets/gallery-27.jpg",
    alt: "Personal Travel Photography",
  },
  {
    id: "personal-6",
    filterKey: "Personal",
    label: "Personal",
    title: "Quiet Solitude",
    src: "/assets/gallery-28.jpg",
    alt: "Personal Travel Photography",
  },
  {
    id: "debut-14",
    filterKey: "Debut",
    label: "Debut",
    title: "Zam Lara's 18th Birthday",
    src: "/assets/gallery-29.jpg",
    alt: "Zam Lara's 18th Birthday",
  },
];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visible = galleryItems.filter(
    (item) => activeFilter === "All" || item.filterKey === activeFilter
  );

  function GalleryCard({ item }: { item: (typeof galleryItems)[number] }) {
    return (
      <div className="aspect-[4/5] overflow-hidden rounded-round-four group/card relative">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover/card:scale-110"
          sizes="(max-width: 768px) 90vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/20 group-hover/card:bg-black/40 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 p-8 w-full translate-y-2 group-hover/card:translate-y-0 transition-transform duration-500">
          <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-white/80">
            {item.label}
          </span>
          <h3 className="text-2xl font-serif text-white mt-1">
            {item.title}
          </h3>
        </div>
      </div>
    );
  }

  return (
    <section id="gallery" className="py-20 md:py-24 lg:px-margin-desktop px-margin-mobile max-w-container-max mx-auto">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-12 gap-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Moments Captured
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            Our <span className="text-primary italic">Gallery</span>
          </h2>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 md:pb-0">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`whitespace-nowrap px-4 py-1.5 text-[10px] uppercase font-bold tracking-widest border-b-2 transition-all ${
                activeFilter === f
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="md:hidden">
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-6 -mx-margin-mobile px-margin-mobile">
          {visible.map((item, i) => (
            <div key={`${item.id}-mobile-${i}`} className="min-w-[82vw] max-w-[82vw] snap-center shrink-0">
              <GalleryCard item={item} />
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((item, i) => (
          <div key={`${item.id}-${i}`}>
            <GalleryCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
