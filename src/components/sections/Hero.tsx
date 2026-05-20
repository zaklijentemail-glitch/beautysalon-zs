import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="pocetna"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[58fr_42fr] min-h-screen">
          {/* Left — text content */}
          <div className="flex flex-col justify-center py-28 lg:py-0 pr-0 lg:pr-16 order-2 lg:order-1">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#7a7a70] mb-10">
              Simply Beauty &nbsp;&middot;&nbsp; Han Pijesak
            </p>

            <h1
              id="hero-heading"
              className="font-heading font-light leading-[0.92] text-[#1c1c1a] mb-8"
              style={{
                fontSize: "clamp(3.25rem, 7.5vw, 6.75rem)",
              }}
            >
              Njegujte
              <br />
              <em>svoju ljepotu</em>
              <br />s povjerenjem.
            </h1>

            <p
              className="text-[#7a7a70] leading-relaxed max-w-[26rem] mb-10 font-light"
              style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}
            >
              Profesionalni tretmani lica, trepavica, obrva i noktiju u prostoru
              koji je stvoren za vaš odmor.
            </p>

            <div className="mb-12">
              <Link
                href="https://www.instagram.com/simplybeauty.zs/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-[#b8967e] text-[#b8967e] text-[11px] tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#b8967e] hover:text-[#fafaf8] transition-all duration-300"
              >
                Zakažite termin
              </Link>
            </div>

            <p className="text-[10px] tracking-[0.18em] uppercase text-[#b8967e]">
              Microneedling &nbsp;&middot;&nbsp; CC Glow &nbsp;&middot;&nbsp;
              Hydrafacial &nbsp;&middot;&nbsp; Lash lifting &nbsp;&middot;&nbsp;
              Brow lifting &nbsp;&middot;&nbsp; Manikir &nbsp;&middot;&nbsp;
              Pedikir
            </p>
          </div>

          {/* Right — image */}
          <div className="relative flex items-center justify-end order-1 lg:order-2 pt-24 pb-10 lg:py-16">
            <div className="relative w-full max-w-[480px] mx-auto lg:mx-0">
              {/* Offset decorative border frame */}
              <div
                className="absolute border border-[#e8e4de]"
                style={{
                  top: "1.5rem",
                  right: "-1rem",
                  bottom: "-1.5rem",
                  left: "1rem",
                }}
                aria-hidden="true"
              />

              {/* Image */}
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                {/*
                  PLACEHOLDER: Replace with actual Simply Beauty studio photo.
                  Ideal: editorial salon interior or skincare treatment close-up.
                  Art direction: warm light, clean background, feminine aesthetic.
                */}
                <Image
                  src="https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=80"
                  alt="Simply Beauty studio — profesionalni beauty tretmani u Han Pijesku"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 38vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 hidden lg:flex"
        aria-hidden="true"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-[#7a7a70] rotate-90 origin-center mb-2">
          scroll
        </span>
        <div className="w-px h-10 bg-[#e8e4de]" />
      </div>
    </section>
  );
}
