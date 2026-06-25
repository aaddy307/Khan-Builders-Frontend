import {
  Clock,
  Building2,
  CreditCard,
  ShieldCheck,
  Heart,
  MapPin,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const features = [
  {
    Icon: Clock,
    title: "On-Time Delivery",
    desc: "We value your time. Our rigorous project management ensures every milestone is met without compromising on quality.",
  },
  {
    Icon: Building2,
    title: "Premium Construction",
    desc: "Partnering with top-tier architects and utilizing best-in-class materials to build structures that stand the test of time.",
  },
  {
    Icon: CreditCard,
    title: "Transparent Pricing",
    desc: "No hidden costs. We maintain absolute financial transparency throughout the entire acquisition and development process.",
  },
  {
    Icon: ShieldCheck,
    title: "Legal Clarity",
    desc: "All our properties boast crystal-clear titles and strict adherence to local zoning and building regulations.",
  },
  {
    Icon: Heart,
    title: "Customer First",
    desc: "A dedicated relationship manager guides you from the initial site visit through to the final handover and beyond.",
  },
  {
    Icon: MapPin,
    title: "Prime Locations",
    desc: "Strategic land acquisition ensures our developments are situated in highly sought-after and rapidly appreciating areas.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="py-24 bg-charcoal-dark text-white">
      <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="mb-16 border-l-4 border-gold pl-6">
          <ScrollReveal delay={100}>
            <h2 className="font-serif text-4xl md:text-[52px] font-bold text-white">
              Why Khan Builders?
            </h2>
          </ScrollReveal>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
          {features.map(({ Icon, title, desc }, i) => (
            <ScrollReveal key={i} delay={i * 100} className="flex flex-col">
              <div className="mb-6 text-gold">
                <Icon size={40} strokeWidth={1} />
              </div>
              <h4 className="mb-3 font-serif text-[20px] font-bold text-white">
                {title}
              </h4>
              <p className="font-sans text-[14px] text-[#A6A6A6] leading-relaxed">
                {desc}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
