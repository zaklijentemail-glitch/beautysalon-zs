import Link from "next/link";

export default function Contact() {
  return (
    <section
      id="kontakt"
      className="py-24 md:py-32 lg:py-40"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[58fr_42fr] gap-16 lg:gap-24 items-start">
          {/* Left — main CTA text */}
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#7a7a70] mb-6">
              Pronađite nas
            </p>

            <h2
              id="contact-heading"
              className="font-heading font-light leading-[0.95] text-[#1c1c1a] mb-8"
              style={{ fontSize: "clamp(2.5rem, 5.5vw, 5rem)" }}
            >
              Zakazivanje
              <br />
              <em>i kontakt.</em>
            </h2>

            <p className="text-[#7a7a70] leading-relaxed font-light max-w-[38ch] mb-10">
              Posjetite naš studio u Han Pijesku ili nas pratite na Instagramu.
              Tu smo da odgovorimo na vaša pitanja i pronađemo termin koji vam odgovara.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="https://www.instagram.com/simplybeauty.zs/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#b8967e] text-[#fafaf8] text-[11px] tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#a5856e] transition-colors duration-300"
              >
                Pratite nas na Instagramu
              </Link>

              <Link
                href="https://www.instagram.com/simplybeauty.zs/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-[#1c1c1a] text-[#1c1c1a] text-[11px] tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#1c1c1a] hover:text-[#fafaf8] transition-all duration-300"
              >
                Zakažite termin
              </Link>
            </div>
          </div>

          {/* Right — address card */}
          <div className="border border-[#e8e4de] p-8 md:p-10 bg-[#fafaf8]">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#7a7a70] mb-8">
              Naša adresa
            </p>

            <address className="not-italic space-y-5">
              <div>
                <p className="font-heading italic text-[#1c1c1a] text-xl mb-1">
                  Simply Beauty
                </p>
                <p className="text-sm text-[#7a7a70] font-light">
                  Han Pijesak
                  <br />
                  Bosna i Hercegovina
                </p>
              </div>

              <div className="w-full h-px bg-[#e8e4de]" aria-hidden="true" />

              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#7a7a70] mb-2">
                  Instagram
                </p>
                <Link
                  href="https://www.instagram.com/simplybeauty.zs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#b8967e] hover:underline underline-offset-4 transition-all"
                >
                  @simplybeauty.zs
                </Link>
              </div>

              <div className="w-full h-px bg-[#e8e4de]" aria-hidden="true" />

              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#7a7a70] mb-2">
                  Radno vrijeme
                </p>
                <p className="text-sm text-[#1c1c1a] font-light">
                  Ponedjeljak &ndash; Subota
                  <br />
                  <span className="text-[#7a7a70]">Po dogovoru</span>
                </p>
              </div>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
