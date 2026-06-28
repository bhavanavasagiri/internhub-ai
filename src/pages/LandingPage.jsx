import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import AnimatedBackground from "../components/AnimatedBackground";

export default function LandingPage() {
  return (
    <div className="bg-[#020617] min-h-screen overflow-hidden relative">
      <AnimatedBackground />

      <Navbar />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}