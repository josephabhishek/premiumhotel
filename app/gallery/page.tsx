import { Metadata } from "next";
import PageHero from "../components/PageHero";
import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
  title: "Gallery | Lumire Hotel & Resort",
  description:
    "Explore our visual journey through Lumire's luxury accommodations, dining, spa, and breathtaking surroundings.",
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        title="Visual Journeys"
        subtitle="A curated collection of moments captured in paradise"
        backgroundImage="https://images.pexels.com/photos/250701/pexels-photo-250701.jpeg?auto=compress&cs=tinysrgb&w=1920"
        accentText="Gallery"
      />
      <GalleryContent />
    </main>
  );
}
