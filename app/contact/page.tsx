import { Metadata } from "next";
import PageHero from "../components/PageHero";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact | Lumire Hotel & Resort",
  description:
    "Contact Lumire Hotel & Resort for reservations, inquiries, and special requests. Our concierge team is available 24/7.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        title="Contact Us"
        subtitle="Our dedicated team is ready to assist with your every request"
        backgroundImage="https://images.pexels.com/photos/250701/pexels-photo-250701.jpeg?auto=compress&cs=tinysrgb&w=1920"
        accentText="Get in Touch"
      />
      <ContactContent />
    </main>
  );
}
