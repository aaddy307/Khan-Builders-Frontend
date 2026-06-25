"use client";

import { useEffect, useRef, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

export default function OurStory() {
  const [imageVisible, setImageVisible] = useState(false);
  const imageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15,
      }
    );

    const currentRef = imageRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="flex flex-col md:flex-row gap-16 items-center px-6 md:px-16 max-w-[1440px] mx-auto">
        {/* Text */}
        <div className="w-full md:w-[55%]">
          <ScrollReveal delay={100}>
            {/* Gold rule */}
            <div className="mb-8 w-[60px] h-px bg-gold" />
            <h2 className="mb-8 font-serif text-4xl md:text-[48px] font-bold text-charcoal-dark leading-[1.2]">
              A Legacy of Excellence
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-6 font-sans text-[18px] text-charcoal leading-[1.7]">
              <p className="drop-cap">
                Founded on the principles of architectural integrity and unyielding quality, Khan
                Builders &amp; Developers has been reshaping the luxury real estate landscape for
                over a decade. Our approach marries timeless design with modern innovation,
                ensuring every structure is not just built, but crafted.
              </p>
              <p>
                We believe that true luxury is quiet. It is found in the meticulous selection of
                materials, the precision of a joint, and the thoughtful choreography of light and
                space. Our portfolio stands as a testament to this philosophy — a curated
                collection of properties that transcend standard living.
              </p>
              <p>
                From initial concept to final handover, our dedicated team of visionaries and
                artisans work in seamless harmony. We don&apos;t just develop land; we curate
                environments that inspire, elevate, and endure for generations.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Image Block */}
        <div className="w-full md:w-[45%] relative" ref={imageRef}>
          {/* Gold border frame */}
          <div
            className={`absolute pointer-events-none -inset-2.5 border border-gold transition-opacity duration-1000 delay-700 ${
              imageVisible ? "opacity-100" : "opacity-0"
            }`}
          />
          
          {/* Real Sourced Photo with Double Curtain Slide Reveal */}
          <div className="overflow-hidden relative z-10 w-full h-[600px]">
            {/* First Curtain: Charcoal */}
            <div
              className={`absolute inset-0 bg-charcoal-dark z-30 transition-transform duration-1000 cubic-bezier(0.77, 0, 0.175, 1) ${
                imageVisible ? "translate-x-full" : "translate-x-0"
              }`}
            />
            {/* Second Curtain: Gold */}
            <div
              className={`absolute inset-0 bg-gold z-20 transition-transform duration-1000 delay-150 cubic-bezier(0.77, 0, 0.175, 1) ${
                imageVisible ? "translate-x-full" : "translate-x-0"
              }`}
            />
            
            {/* Image */}
            <img
              src="/AboutsUsMain.jpg"
              alt="Ahmed Khan - Founder of Khan Builders & Developers"
              className={`w-full h-full object-cover transition-all duration-1200 ease-out delay-300 ${
                imageVisible ? "scale-100 opacity-100" : "scale-110 opacity-0"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
