import { Gem, Eye } from "lucide-react";

const cards = [
  {
    Icon: Gem,
    title: "Our Mission",
    text: "To elevate the standard of urban living through architectural innovation, uncompromising quality, and sustainable development practices.",
  },
  {
    Icon: Eye,
    title: "Our Vision",
    text: "To be the global benchmark for excellence in luxury real estate, creating landmarks that stand as legacies for future generations.",
  },
];

export default function MissionVision() {
  return (
    <section className="py-24" style={{ background: "#F8F4EF" }}>
      <div
        className="px-6 md:px-16"
        style={{ maxWidth: "1440px", margin: "0 auto" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {cards.map(({ Icon, title, text }, i) => (
            <div
              key={i}
              className="relative flex flex-col items-center text-center p-12 md:p-16"
              style={{
                background: "#FFFFFF",
                border: "1px solid #111111",
              }}
            >
              {/* Gold center divider (desktop only) */}
              {i === 0 && (
                <div
                  className="hidden md:block absolute"
                  style={{
                    right: 0,
                    top: "25%",
                    bottom: "25%",
                    width: "1px",
                    background: "#C9A84C",
                  }}
                />
              )}

              <div className="mb-6" style={{ color: "#C9A84C" }}>
                <Icon size={48} strokeWidth={1.5} />
              </div>
              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "28px",
                  fontWeight: "700",
                  color: "#111111",
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "15px",
                  color: "#444444",
                  lineHeight: "1.7",
                  maxWidth: "340px",
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
