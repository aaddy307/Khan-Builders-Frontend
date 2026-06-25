import ScrollReveal from "@/components/ScrollReveal";

const values = [
  {
    number: "01",
    title: "Integrity",
    desc: "Transparency in every transaction and honesty in every promise we make to our clients.",
  },
  {
    number: "02",
    title: "Innovation",
    desc: "Embracing cutting-edge technology and design trends to create timeless architectural marvels.",
  },
  {
    number: "03",
    title: "Excellence",
    desc: "A meticulous attention to detail that ensures every finish meets our uncompromising standards.",
  },
];

export default function ValuesSection() {
  return (
    <section className="py-24 md:py-32 bg-charcoal-dark text-white">
      <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
        {/* Heading */}
        <ScrollReveal delay={100}>
          <h2 className="text-center mb-16 font-serif text-4xl md:text-[48px] font-bold text-white">
            Our Core Values
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {values.map((v, i) => (
            <ScrollReveal
              key={i}
              delay={i * 150}
              className={`relative overflow-hidden p-12 flex flex-col items-center text-center ${
                i < 2 ? "border-b md:border-b-0 md:border-r border-gold-muted" : ""
              }`}
            >
              {/* Faint large number */}
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                aria-hidden="true"
              >
                <span className="font-serif text-[130px] font-bold text-gold opacity-8 select-none">
                  {v.number}
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="mb-5 font-serif text-[28px] font-bold text-white">
                  {v.title}
                </h3>
                <p className="font-sans text-[15px] text-[#A6A6A6] leading-relaxed">
                  {v.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
