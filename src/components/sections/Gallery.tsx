import Image from "next/image";
import Link from "next/link";

type GalleryItem = {
  src: string;
  alt: string;
  aspectClass: string;
};

/*
  PLACEHOLDER IMAGES:
  Replace these Unsplash URLs with actual Simply Beauty studio photos.
  Art direction: consistent warm, clean aesthetic across all images.
  Recommended: mix of treatment close-ups, before/after, studio ambience.
*/
const items: GalleryItem[] = [
  {
    src: "/images/radovi/2.webp",
    alt: "Skincare tretman — CC Glow i Hydrafacial u Han Pijesku",
    aspectClass: "aspect-[3/4]",
  },
  {
    src: "/images/radovi/1.webp",
    alt: "Njega lica — profesionalni tretman u Simply Beauty studiju",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/radovi/3.webp",
    alt: "Microneedling tretman za obnovu kože",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/radovi/4.webp",
    alt: "Njega noktiju — manikir i pedikir u Simply Beauty",
    aspectClass: "aspect-[3/4]",
  },
  {
    src: "/images/radovi/5.webp",
    alt: "Lash i brow lifting — profesionalne trepavice i obrve",
    aspectClass: "aspect-[2/3]",
  },
];

export default function Gallery() {
  return (
    <section
      className="py-24 md:py-32 lg:py-40 bg-[#f2ede8] overflow-hidden"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#7a7a70] mb-4">
            Galerija
          </p>
          <h2
            id="gallery-heading"
            className="font-heading font-light text-[#1c1c1a] leading-[0.95]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Naši radovi.
          </h2>
        </div>

        <Link
          href="https://www.instagram.com/simplybeauty.zs/"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-[11px] tracking-[0.18em] uppercase text-[#b8967e] hover:underline underline-offset-4 hidden md:block"
        >
          Više na Instagramu &rarr;
        </Link>
      </div>

      {/* Horizontal scroll strip — snap on mobile */}
      <div
        className="flex gap-3 md:gap-4 overflow-x-auto pb-2 px-6 md:px-12 lg:px-16 snap-x snap-mandatory md:snap-none scrollbar-none"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        role="list"
        aria-label="Galerija radova Simply Beauty studija"
      >
        {items.map((item, index) => (
          <div
            key={index}
            className={`relative flex-shrink-0 snap-start overflow-hidden ${item.aspectClass}`}
            style={{
              width:
                index % 2 === 0
                  ? "clamp(200px, 28vw, 340px)"
                  : "clamp(220px, 32vw, 380px)",
            }}
            role="listitem"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 70vw, 30vw"
            />
          </div>
        ))}
      </div>

      <div className="md:hidden mt-6 px-6">
        <Link
          href="https://www.instagram.com/simplybeauty.zs/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] tracking-[0.18em] uppercase text-[#b8967e]"
        >
          Više na Instagramu &rarr;
        </Link>
      </div>
    </section>
  );
}
