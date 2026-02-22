"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import TechStack from "@/sections/TechStack";
import Leadership from "@/sections/Leadership";
import Contact from "@/sections/Contact";

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Framer motion scroll progress indicator
  const { scrollXProgress, scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(isMobile ? scrollYProgress : scrollXProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavigate = (id: string) => {
    const section = document.getElementById(id);
    if (!section || !containerRef.current) return;

    if (isMobile) {
      // vertical scroll fallback
      containerRef.current.scrollTo({
        top: section.offsetTop,
        behavior: "smooth"
      });
    } else {
      // horizontal snap scrolling
      containerRef.current.scrollTo({
        left: section.offsetLeft,
        behavior: "smooth"
      });
    }
    setActiveSection(id);
  };

  // Setup intersection observer to update active section
  useEffect(() => {
    const options = {
      root: containerRef.current,
      rootMargin: "0px",
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    const sections = containerRef.current?.querySelectorAll("section");
    sections?.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-background text-foreground">
      <CustomCursor />

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] transform origin-left shadow-[0_0_10px_rgba(0,240,255,0.8)]"
        style={{ scaleX }}
      />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Container Container (Snap Scroll) */}
      <div
        ref={containerRef}
        className="w-full h-full lg:flex lg:flex-row lg:overflow-x-auto lg:overflow-y-hidden overflow-y-auto overflow-x-hidden lg:snap-x lg:snap-mandatory no-scrollbar"
      >
        <Hero id="hero" />
        <About id="about" />
        <Experience id="experience" />
        <Projects id="projects" />
        <TechStack id="tech" />
        <Leadership id="leadership" />
        <Contact id="contact" />
      </div>
    </main>
  );
}
