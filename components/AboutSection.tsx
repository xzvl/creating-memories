import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24 lg:px-margin-desktop px-margin-mobile max-w-container-max mx-auto flex flex-col md:flex-row gap-14 md:gap-20 items-start md:items-center">
      <div className="w-full md:w-1/2 flex justify-center">
        <div className="polaroid-frame max-w-[360px] md:max-w-[500px] w-full">
          <div className="relative aspect-[4/5] sm:aspect-square overflow-hidden">
            <Image
              src="/assets/me.jpg"
              alt="Lani - Photographer"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 80vw, 500px"
            />
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
          About Me
        </span>
        <h2 className="text-4xl md:text-5xl font-serif mt-4">
          Hi, I&apos;m <span className="text-primary italic">Lani</span>
        </h2>
        <p className="text-[11px] font-bold tracking-widest uppercase mt-4 text-on-surface-variant">
          Photographer | Storyteller | Dreamer
        </p>
        <p className="mt-8 text-on-surface-variant leading-relaxed text-sm max-w-md">
          I believe every photo holds a story worth remembering. My goal is to
          capture genuine emotions, natural light, and the beauty in every detail.
          Let&apos;s create something beautiful together.
        </p>
      </div>
    </section>
  );
}
