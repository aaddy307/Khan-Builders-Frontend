import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import Timeline from "@/components/about/Timeline";
import ValuesSection from "@/components/about/ValuesSection";
import TeamSection from "@/components/about/TeamSection";

export const metadata = {
  title: "About Us | Khan Builders & Developers",
  description:
    "Learn about Khan Builders & Developers — our legacy, mission, vision, and the visionary team behind India's premier luxury real estate developments.",
  openGraph: {
    title: "About Us | Khan Builders & Developers",
    description:
      "Built on Trust. Driven by Vision. Discover our story and legacy in luxury real estate.",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <Timeline />
      <ValuesSection />
      <TeamSection />
    </>
  );
}
