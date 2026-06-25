import ScrollReveal from "@/components/ScrollReveal";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Happy Families" },
  { value: "12", label: "Landmark Projects" },
  { value: "3", label: "Cities Present" },
];

export default function StatsSection() {
  return (
    <section className="relative py-20 bg-charcoal border-y border-white/5 overflow-hidden">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 px-6 md:px-16 max-w-[1440px] mx-auto">
        {stats.map((stat, i) => (
          <ScrollReveal key={i} delay={i * 100}>
            <div className="group flex flex-col items-center justify-center p-8 bg-charcoal-dark/40 border border-gold-muted/20 rounded-[3px] backdrop-blur-xs relative overflow-hidden transition-all duration-500 hover:border-gold hover:shadow-[0_15px_35px_rgba(0,0,0,0.35)] hover:-translate-y-1.5 min-h-[170px]">
              {/* Top border accent line that expands on hover */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-gold transition-all duration-500 group-hover:w-full group-hover:h-[2px]" />
              
              {/* Glow element inside the card */}
              <div className="absolute inset-0 bg-linear-to-t from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Stat Value */}
              <div className="font-serif text-4xl md:text-[54px] font-bold text-white transition-all duration-500 group-hover:text-gold group-hover:scale-105 leading-none mb-3">
                {stat.value}
              </div>
              
              {/* Stat Label */}
              <div className="font-sans text-[10px] md:text-[11px] font-semibold text-[#A6A6A6] uppercase tracking-[0.2em] text-center group-hover:text-white transition-colors duration-300 leading-normal">
                {stat.label}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
