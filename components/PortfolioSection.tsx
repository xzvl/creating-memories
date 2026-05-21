import Image from "next/image";
import Link from "next/link";

const images = [
  {
    src: "/assets/portfolio-1.jpg",
    alt: "Portfolio 1",
    offset: false,
  },
  {
    src: "/assets/portfolio-2.jpg",
    alt: "Portfolio 2",
    offset: true,
  },
  {
    src: "/assets/portfolio-3.jpg",
    alt: "Portfolio 3",
    offset: false,
  },
  {
    src: "/assets/portfolio-4.jpg",
    alt: "Portfolio 4",
    offset: true,
  },
  {
    src: "/assets/portfolio-5.jpg",
    alt: "Portfolio 5",
    offset: false,
  },
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 lg:px-margin-desktop px-margin-mobile max-w-container-max mx-auto">
      <div className="flex flex-col md:flex-row justify-between lg:items-end mb-12 gap-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            Stories Through
            <br />
            <span className="text-primary italic">My Lens</span>
          </h2>
        </div>
        <div className="max-w-xs lg:text-right">
          <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
            A collection of moments, places, and people that inspire me every day.
          </p>
          <Link
            href="#gallery"
            className="bg-primary text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:brightness-110"
          >
            View Gallery
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className={`aspect-[3/4] overflow-hidden relative${img.offset ? " mt-8 md:mt-12" : ""}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-all duration-700"
              sizes="(max-width: 768px) 50vw, 20vw"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
