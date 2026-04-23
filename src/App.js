import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import SocialProof from "@/components/site/SocialProof";
import Gallery from "@/components/site/Gallery";
import CTASection from "@/components/site/CTASection";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import FloatingWhatsApp from "@/components/site/FloatingWhatsApp";

function Home() {
  useEffect(() => {
    document.title =
      "Stúdio Alan Nicolau — Hairstyle e Makeup · Pouso Alegre MG";
  }, []);

  return (
    <div className="App bg-white text-[#0A0A0A]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <SocialProof />
        <Gallery />
        <CTASection />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
