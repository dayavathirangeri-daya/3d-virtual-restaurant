import { useState, useEffect } from "react";

import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Featured from "./components/Featured";
import Chef from "./components/Chef";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import Offers from "./components/Offers";
import Reservation from "./components/Reservation";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import FloatingButton from "./components/FloatingButton";
import BackToTop from "./components/BackToTop";
import WhatsApp from "./components/WhatsApp";
import ParticlesBackground from "./components/ParticlesBackground";
import ThemeToggle from "./components/ThemeToggle";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="relative bg-black">
      <ParticlesBackground />
      <ScrollProgress />
      <ThemeToggle />
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Featured />
      <Chef />
      <Menu />
      <Offers />
      <Gallery />
      <Reservation />
      <Testimonials />
      <Contact />
      <MapSection />
      <Footer />
      <FloatingButton />
      <BackToTop />
      <WhatsApp />
    </div>
  );
};

export default App;
