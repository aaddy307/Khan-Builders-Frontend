"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How do I schedule a site visit?",
    a: "You can contact us via phone, email, or use the enquiry form on this page. Our team will schedule a convenient time for your visit within 24 hours.",
  },
  {
    q: "What types of properties does Khan Builders develop?",
    a: "We develop premium residential apartments, luxury villas, plotted developments, and Grade-A commercial spaces across major Indian cities.",
  },
  {
    q: "Is there a home loan facility available?",
    a: "Yes, we have tie-ups with leading banks and NBFCs to offer competitive home loan rates. Our finance team will guide you through the entire process.",
  },
  {
    q: "What is the typical handover timeline?",
    a: "We are committed to on-time delivery. Typical handover timelines are clearly defined in the agreement, and we provide regular project updates throughout construction.",
  },
  {
    q: "Are all properties RERA registered?",
    a: "Absolutely. All our projects are RERA compliant and registered. We maintain complete legal transparency with clear property titles.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-16 md:py-24" style={{ background: "#FFFFFF" }}>
      <div
        className="px-6 md:px-16"
        style={{ maxWidth: "1440px", margin: "0 auto" }}
      >
        <h2
          className="mb-12"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: "700",
            color: "#111111",
          }}
        >
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-0">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                style={{ borderBottom: "1px solid rgba(17,17,17,0.1)" }}
              >
                <button
                  onClick={() => toggle(i)}
                  className="flex justify-between items-center w-full text-left py-5"
                  aria-expanded={isOpen}
                  style={{ background: "transparent", border: "none", cursor: "pointer" }}
                >
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "15px",
                      fontWeight: "600",
                      color: isOpen ? "#C9A84C" : "#111111",
                      lineHeight: "1.5",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className="shrink-0 ml-4"
                    style={{ color: "#C9A84C" }}
                  >
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <div className={`faq-content ${isOpen ? "open" : ""}`}>
                  <p
                    className="pb-5"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "15px",
                      color: "#666666",
                      lineHeight: "1.7",
                    }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
