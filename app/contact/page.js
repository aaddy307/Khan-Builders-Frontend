import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import ContactMap from "@/components/contact/ContactMap";
import FaqAccordion from "@/components/contact/FaqAccordion";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Contact Us | Khan Builders & Developers",
  description:
    "Get in touch with Khan Builders & Developers. Visit our office, call us, or send an enquiry. Our team is here to help you find your dream home.",
  openGraph: {
    title: "Contact Us | Khan Builders & Developers",
    description:
      "Reach out to our luxury real estate experts and start your journey.",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden flex flex-col justify-center bg-charcoal-dark h-[45vh] min-h-[360px]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-no-repeat"
            style={{
              backgroundImage: "url('/ContactUs.jpg')",
              backgroundAttachment: "fixed",
              backgroundPosition: "center 150%",
            }}
          />
          {/* Semi-transparent dark overlay to ensure readability */}
          <div className="absolute inset-0 bg-charcoal-dark/84" />
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 grid-bg opacity-30" />
        </div>

        {/* Geometric SVG Overlay */}
        <div className="absolute bottom-0 right-0 pointer-events-none p-16 opacity-15 z-10">
          <svg width="220" height="220" viewBox="0 0 100 100" fill="none">
            <polygon
              points="50,0 100,50 50,100 0,50"
              stroke="#C5A059"
              strokeWidth="1"
              fill="rgba(197,160,89,0.1)"
            />
            <polygon
              points="50,10 90,50 50,90 10,50"
              stroke="#C5A059"
              strokeWidth="0.5"
              fill="none"
            />
          </svg>
        </div>

        <div className="relative z-10 px-6 md:px-16 w-full max-w-[1440px] mx-auto">
          {/* Breadcrumb */}
          <ScrollReveal delay={100}>
            <p className="mb-6 uppercase font-sans text-[11px] font-semibold tracking-[0.2em] text-gold/60">
              <span className="text-white">Home</span> / Contact Us
            </p>
          </ScrollReveal>

          {/* Headline */}
          <ScrollReveal delay={200}>
            <h1 className="font-serif text-5xl md:text-[64px] font-bold text-white leading-[1.1] tracking-tight">
              Let&apos;s Start a <span className="text-gold italic font-medium">Conversation</span>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info Cards */}
      <ContactInfo />

      {/* Form + Map Section */}
      <section className="py-16 md:py-24" style={{ background: "#FFFFFF" }}>
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 px-6 md:px-16"
          style={{ maxWidth: "1440px", margin: "0 auto" }}
        >
          {/* Left: Form */}
          <div>
            <div className="mb-4" style={{ width: "48px", height: "1px", background: "#C9A84C" }} />
            <h2
              className="mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(24px, 3vw, 36px)",
                fontWeight: "700",
                color: "#111111",
              }}
            >
              Send an Enquiry
            </h2>
            <p
              className="mb-10"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                color: "#7A7A7A",
                lineHeight: "1.6",
              }}
            >
              Fill in the form and our team will reach out to you within 24 hours.
            </p>
            <ContactForm />
          </div>

          {/* Right: Map */}
          <div className="w-full h-[450px] lg:h-full">
            <ContactMap />
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <FaqAccordion />
    </>
  );
}
