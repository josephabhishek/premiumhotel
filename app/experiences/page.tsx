import { Metadata } from "next";
import PageHero from "../components/PageHero";
import ExperiencesContent from "./ExperiencesContent";

export const metadata: Metadata = {
  title: "Experiences | Lumire Hotel & Resort",
  description:
    "Discover curated experiences at Lumire. From world-class spa treatments to fine dining, every moment is designed to rejuvenate and inspire.",
};

export default function ExperiencesPage() {
  return (
    <main>
      <PageHero
        title="Curated Experiences"
        subtitle="Moments crafted to inspire wonder, restore balance, and create memories that last a lifetime"
        backgroundImage="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1920"
        accentText="Signature Moments"
      />
      <ExperiencesContent />
    </main>
  );
}
