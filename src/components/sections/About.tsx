import Image from "next/image";

export default function About() {
  return (
    <section
      id="o-studiju"
      className="py-24 md:py-32 lg:py-40"
      aria-labelledby="about-heading"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-12 lg:gap-20 items-center">
          {/* Image column */}
          <div className="relative">
            <div className="relative aspect-[4/5] w-full max-w-[520px]">
              {/*
                PLACEHOLDER: Replace with Simply Beauty studio interior or
                therapist-at-work photo. Art direction: natural daylight,
                warm tones, clean and calm environment.
              */}
              <Image
                src="/images/hero.webp"
                alt="Simply Beauty studio — njega lica i profesionalni tretmani u Han Pijesku"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 38vw"
              />
            </div>

            {/* Small accent block — editorial detail */}
            <div
              className="absolute bottom-0 right-0 w-24 h-24 bg-[#f2ede8] -z-10 translate-x-3 translate-y-3"
              aria-hidden="true"
            />
          </div>

          {/* Text column */}
          <div className="lg:pl-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#7a7a70] mb-6">
              O studiju
            </p>

            <h2
              id="about-heading"
              className="font-heading font-light leading-[0.95] text-[#1c1c1a] mb-8"
              style={{ fontSize: "clamp(2.5rem, 4.5vw, 4rem)" }}
            >
              Naš studio.
            </h2>

            <div className="space-y-5 text-[#7a7a70] leading-relaxed font-light max-w-[42ch]">
              <p>
                Simply Beauty je nastao iz ljubavi prema njezi i pažnji prema
                svakom detalju. Studio smo otvorili s jednim ciljem: pružiti vam
                tretmane koji daju prave rezultate i osjećaj da ste brinuli o
                sebi.
              </p>
              <p>
                Radimo u mirnom, urednom prostoru gdje se možete opustiti i
                prepustiti brizi naše ekipe. Svaki tretman prilagođavamo
                individualno, jer ne postoji jedno rješenje za sve.
              </p>
            </div>

            {/* Pullout quote */}
            <blockquote
              className="font-heading italic text-[#1c1c1a] my-10 pl-6 border-l-2 border-[#b8967e]"
              style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)" }}
            >
              &ldquo;Povjerenje naših klijentica gradi se tretman po
              tretman.&rdquo;
            </blockquote>

            <dl className="flex gap-10 mt-2">
              <div>
                <dt className="text-[10px] tracking-[0.25em] uppercase text-[#7a7a70] mb-1">
                  Lokacija
                </dt>
                <dd className="text-sm text-[#1c1c1a]">Han Pijesak, BiH</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.25em] uppercase text-[#7a7a70] mb-1">
                  Instagram
                </dt>
                <dd className="text-sm">
                  <a
                    href="https://www.instagram.com/simplybeauty.zs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#b8967e] hover:underline underline-offset-4"
                  >
                    @simplybeauty.zs
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
