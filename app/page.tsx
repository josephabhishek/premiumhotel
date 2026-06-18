import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Rooms from "./components/Rooms";
import Experiences from "./components/Experiences";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Rooms />
      <Experiences />
      <Gallery />
      <Testimonials />
      <Booking />
      <Footer />
    </main>
  );
}
