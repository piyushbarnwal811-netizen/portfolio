import React from "react";
import { useEffect, useState } from "react";
import Achievements from "./sections/Achievements";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Resume from "./sections/Resume";
import Skills from "./sections/Skills";
import CursorGlow from "./components/CursorGlow";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Particles from "./components/Particles";
import ScrollProgress from "./components/ScrollProgress";

const App = () => {
  const [loading, setLoading] = useState(true);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("light", isLight);
  }, [isLight]);

  return (
    <>
      {loading && <Loader />}
      <ScrollProgress />
      <CursorGlow />
      <Particles />
      <div className="relative z-10">
        <Navbar isLight={isLight} onToggleTheme={() => setIsLight((prev) => !prev)} />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Resume />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default App;
