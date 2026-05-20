type Pillar = {
  heading: string;
  body: string;
};

const pillars: Pillar[] = [
  {
    heading: "Individualni pristup",
    body: "Nema generičkih rutina. Svaki tretman prilagođavamo vašem tipu kože, vašim željama i vašem ritmu — jer ono što radi za drugu osobu ne mora raditi za vas.",
  },
  {
    heading: "Provjeren kvalitet",
    body: "Koristimo preparate koji daju vidljive rezultate. Naš tim kontinuirano prati razvoj u oblasti njege i prilagođava tehnike onome što zaista funkcioniše.",
  },
  {
    heading: "Prostor koji diše",
    body: "Studio je stvoren kao tih i uređen prostor gdje se možete potpuno prepustiti odmoru. Bez žurbe, bez gužve.",
  },
];

export default function WhyUs() {
  return (
    <section
      className="py-24 md:py-32 lg:py-40"
      aria-labelledby="why-heading"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Large editorial statement */}
        <div className="mb-20 md:mb-24 max-w-[900px]">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#7a7a70] mb-8">
            Naša filozofija
          </p>

          <h2
            id="why-heading"
            className="font-heading italic font-light text-[#1c1c1a] leading-[1.05]"
            style={{ fontSize: "clamp(2.25rem, 5.5vw, 5rem)" }}
          >
            Svaki posjet Simply Beauty studiju
            <br className="hidden md:block" />
            &nbsp;je prostor za vas.
          </h2>
        </div>

        {/* Three pillars — asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.heading}
              className={`py-10 md:py-0 md:px-10 ${
                i < pillars.length - 1
                  ? "border-b md:border-b-0 md:border-r border-[#e8e4de]"
                  : ""
              } ${i === 0 ? "md:pl-0" : ""} ${
                i === pillars.length - 1 ? "md:pr-0" : ""
              }`}
            >
              <div className="w-8 h-px bg-[#b8967e] mb-7" aria-hidden="true" />
              <h3
                className="font-heading font-light text-[#1c1c1a] mb-4 leading-tight"
                style={{ fontSize: "clamp(1.35rem, 2vw, 1.65rem)" }}
              >
                {pillar.heading}
              </h3>
              <p className="text-sm text-[#7a7a70] leading-relaxed font-light">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
