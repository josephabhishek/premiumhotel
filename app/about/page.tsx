import { Metadata } from "next";
import PageHero from "../components/PageHero";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Lumire | Our Story & Heritage",
  description:
    "Discover the story of Lumire Hotel & Resort. Since 1952, we have been crafting unforgettable luxury experiences in paradise.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="A Legacy of Refined Luxury"
        subtitle="Discover the story behind six decades of exceptional hospitality"
        backgroundImage="https://images.pexels.com/photos/3221850/pexels-photo-3221850.jpeg?auto=compress&cs=tinysrgb&w=1920"
        accentText="Our Story"
      />
      <AboutContent />
    </main>
  );
}
