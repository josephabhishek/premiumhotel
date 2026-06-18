import { Metadata } from "next";
import PageHero from "../components/PageHero";
import RoomsContent from "./RoomsContent";

export const metadata: Metadata = {
  title: "Rooms & Suites | Lumire Hotel & Resort",
  description:
    "Discover our collection of luxury accommodations. From ocean-view rooms to presidential villas, each space is designed as your personal sanctuary.",
};

export default function RoomsPage() {
  return (
    <main>
      <PageHero
        title="Rooms & Suites"
        subtitle="Each accommodation is a sanctuary of refined elegance, designed for those who appreciate life's finest details"
        backgroundImage="https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1920"
        accentText="Accommodations"
      />
      <RoomsContent />
    </main>
  );
}
