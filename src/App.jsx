import NavBar from "./components/NavBar";
import HeroSection from "./sections/HeroSection";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import AboutIntroSection from "./sections/AboutIntroSection";
import FilmPostersSection from "./sections/FilmPostersSection";
import CompanyStatsSection from "./sections/CompanyStatsSection";
import GiantTypographySection from "./sections/GiantTypographySection";
import TeamSection from "./sections/TeamSection";
import TestimonialSection from "./sections/TestimonialSection";
import FooterSection from "./sections/FooterSection";
import UnderConstruction from "./pages/UnderConstruction";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const HomePage = () => {
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    }
  }, []);

  return (
    <main>
      <NavBar />
      <HeroSection />
      <AboutIntroSection />
      <FilmPostersSection />
      <CompanyStatsSection />
      <GiantTypographySection />
      <TeamSection />
      <TestimonialSection />
      <FooterSection />
    </main>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/service/:service" element={<UnderConstruction />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
