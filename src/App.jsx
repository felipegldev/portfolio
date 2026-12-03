
import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar/Sidebar";

import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Contact from "./sections/Contact";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const handleNavigate = (section) => {
    const target = document.getElementById(section);

    if (!target) return;

    setActiveSection(section);

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    const container = document.querySelector(".portfolio-content");

    if (!container) return;

    const sections = container.querySelectorAll(
      "#home, #about, #skills, #work, #contact"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: container,
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-layout">
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="portfolio-content">
        <Home />
        <About />
        <Skills />
        <Work />
        <Contact />
      </main>
    </div>
  );
}

export default App;
