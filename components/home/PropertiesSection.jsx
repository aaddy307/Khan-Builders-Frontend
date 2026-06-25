'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { getFeaturedProperties } from '@/services/publicService';

export default function PropertiesSection() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    getFeaturedProperties()
      .then((res) => setProperties(res.data || []))
      .catch(() => {});
  }, []);

  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
        <div className="mb-16">
          <ScrollReveal delay={100}>
            <p className="mb-4 uppercase text-gold font-sans text-[11px] font-bold tracking-[0.2em] border-l-2 border-gold pl-3">
              Our Properties
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h2 className="font-serif text-4xl md:text-[52px] font-bold text-charcoal-dark leading-[1.2]">
              Spaces Crafted for the
              <br />
              Finest Living
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {properties.slice(0, 3).map((prop, index) => (
            <ScrollReveal key={prop._id} delay={index * 150} className="h-full">
              <div className="property-card group bg-white border border-charcoal-dark/10 rounded-[2px] overflow-hidden hover:border-gold/50 transition-colors duration-300 flex flex-col h-full shadow-sm hover:shadow-md">
                <div className="relative overflow-hidden aspect-4/5">
                  {prop.images?.[0]?.url || prop.image ? (
                    <img
                      src={prop.images?.[0]?.url || prop.image}
                      alt={prop.name}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-charcoal-dark/10 flex items-center justify-center">
                      <span className="text-gold/30 text-4xl">◆</span>
                    </div>
                  )}
                  <span className="absolute top-4 left-4 bg-charcoal-dark text-white font-sans text-[10px] font-bold px-3 py-1 tracking-[0.15em] uppercase">
                    {prop.type}
                  </span>
                </div>

                <div className="p-8 flex flex-col grow relative bg-cream">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-gold" />
                  <h3 className="mb-1 font-serif text-[22px] font-bold text-charcoal-dark mt-2 leading-tight group-hover:text-gold transition-colors duration-300">
                    {prop.name}
                  </h3>
                  <p className="mb-4 uppercase font-sans text-[11px] font-semibold text-[#AAAAAA] tracking-[0.12em]">
                    {prop.location}
                  </p>
                  <p className="mb-6 font-sans text-[14px] text-muted leading-relaxed grow">
                    {prop.description}
                  </p>
                  <Link
                    href={`/properties/${prop.slug}`}
                    className="inline-flex items-center gap-2 uppercase font-sans text-[11px] font-bold text-charcoal-dark tracking-[0.15em] border-b border-gold pb-1 self-start transition-colors duration-300 hover:text-gold"
                  >
                    View Details
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-16 text-center">
          <ScrollReveal delay={300}>
            <Link
              href="/properties"
              className="uppercase border border-charcoal-dark/20 text-charcoal-dark px-9 py-4 font-sans font-bold text-[11px] tracking-[0.2em] rounded-[2px] transition-all duration-300 hover:bg-charcoal-dark hover:text-white"
            >
              View All Properties
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
