type Service = {
  number: string;
  name: string;
  description: string;
};

type ServiceGroup = {
  label: string;
  services: Service[];
};

const groups: ServiceGroup[] = [
  {
    label: "Njega lica",
    services: [
      {
        number: "01",
        name: "Microneedling",
        description:
          "Tretman koji potiče prirodnu obnovu kože sitnim iglicama — vidljivi rezultati u strukturi i tenu.",
      },
      {
        number: "02",
        name: "CC Glow",
        description:
          "Instant ujednačen ten i zdrav sjaj bez napadnog efekta. Lica koja izgledaju odmorno i njegovano.",
      },
      {
        number: "03",
        name: "Hydrafacial",
        description:
          "Dubinsko čišćenje, eksfolijacija i intenzivna hidratacija u jednom tretmanu.",
      },
    ],
  },
  {
    label: "Trepavice i obrve",
    services: [
      {
        number: "04",
        name: "Lash lifting",
        description:
          "Prirodno podignute i poduljene trepavice bez ljepila i proširenja. Efekt traje do osam sedmica.",
      },
      {
        number: "05",
        name: "Brow lifting",
        description:
          "Oblikovane, poredane i uređene obrve koje kadriraju lice na pravi način.",
      },
    ],
  },
  {
    label: "Nokti",
    services: [
      {
        number: "06",
        name: "Manikir",
        description:
          "Detaljna njega ruku i noktiju uz pedantan završetak. Rezultat koji govori za sebe.",
      },
      {
        number: "07",
        name: "Pedikir",
        description:
          "Kompletan tretman njege stopala u urednom i mirnom okruženju.",
      },
    ],
  },
];

export default function Services() {
  return (
    <section
      id="tretmani"
      className="py-24 md:py-32 lg:py-40 bg-[#f2ede8]"
      aria-labelledby="services-heading"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="mb-16 md:mb-20 lg:grid lg:grid-cols-[58fr_42fr] lg:gap-16 items-end">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#7a7a70] mb-6">
              Šta nudimo
            </p>
            <h2
              id="services-heading"
              className="font-heading font-light leading-[0.95] text-[#1c1c1a]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Naši tretmani.
            </h2>
          </div>
          <p className="text-[#7a7a70] leading-relaxed font-light mt-6 lg:mt-0 max-w-[38ch]">
            Svaki tretman je osmišljen da donese vidljive rezultate
            uz minimalnu intervenciju u vaš prirodni izgled.
          </p>
        </div>

        {/* Service groups */}
        <div className="space-y-16 md:space-y-20">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#b8967e] mb-6 pb-4 border-b border-[#e8e4de]">
                {group.label}
              </p>

              <ul className="divide-y divide-[#e8e4de]" role="list">
                {group.services.map((service) => (
                  <li
                    key={service.name}
                    className="group grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto] gap-x-6 md:gap-x-10 items-start md:items-center py-6 md:py-7 cursor-default"
                  >
                    <span className="text-[11px] tracking-[0.2em] text-[#b8967e] pt-0.5 font-light">
                      {service.number}
                    </span>

                    <div className="min-w-0">
                      <h3
                        className="font-heading font-light text-[#1c1c1a] leading-none mb-2 group-hover:text-[#b8967e] transition-colors duration-200"
                        style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)" }}
                      >
                        {service.name}
                      </h3>
                      <p className="text-sm text-[#7a7a70] font-light leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <span
                      className="hidden md:block text-[#e8e4de] group-hover:text-[#b8967e] transition-colors duration-200 text-lg"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
