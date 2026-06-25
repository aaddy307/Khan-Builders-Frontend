import ScrollReveal from "@/components/ScrollReveal";

const team = [
  {
    name: "Ahmed Khan",
    role: "CEO & Founder",
    image: "/AboutsUsMain.jpg",
  },
  {
    name: "Elena Rodriguez",
    role: "Chief Architect",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Marcus Sterling",
    role: "Design Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
];

export default function TeamSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
        <ScrollReveal delay={100}>
          <h2 className="font-serif text-4xl md:text-[48px] font-bold text-center text-charcoal-dark mb-20">
            The Visionaries
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <div className="team-card-hover group flex flex-col cursor-pointer">
                {/* Photo */}
                <div className="overflow-hidden mb-6 aspect-4/5 bg-cream-dark">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                </div>

                {/* Info */}
                <div className="relative pb-4">
                  <span className="block mb-2 font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase">
                    {member.role}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-charcoal-dark transition-colors duration-300 group-hover:text-gold">
                    {member.name}
                  </h3>
                  {/* Animated gold underline */}
                  <div className="absolute bottom-0 left-0 h-[2px] bg-gold w-0 transition-all duration-500 ease-out group-hover:w-full" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
