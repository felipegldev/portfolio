import { useRef, useState, useCallback } from 'react';
import OtterIcon from './OtterIcon/OtterIcon';
import Projects from './Projects/Projects';

export default function Portfolio() {
  const topRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const el = topRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x}%`);
    el.style.setProperty('--my', `${y}%`);
  }, []);

  return (
    <div className="fgl-page">
      <div
        ref={topRef}
        className={`fgl-top${hovering ? ' is-hovering' : ''}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <div className="fgl-base-light">
          <div className="fgl-hero-text">
            <h1 className="fgl-headline fgl-headline--name">Felipe Ignacio Gutiérrez Leyton</h1>
          </div>
        </div>

        <div className="fgl-curtain">
          <div className="fgl-hero-text">
            <h1 className="fgl-headline fgl-headline--title">Analista Programador Computacional</h1>
          </div>
        </div>

        <nav className="fgl-nav">
          <span className="fgl-brand">
            <OtterIcon size={44} />
            <span className="fgl-mono">FGL</span>
          </span>
          <div className="fgl-nav-links">
            <a href="#proyectos">Proyectos</a>
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#contacto">Contacto</a>
          </div>
        </nav>

        <section className="fgl-hero">
          <p className={`fgl-hint${hovering ? ' is-hidden' : ''}`}>pasa el cursor</p>
        </section>
      </div> {/* */}

      <hr className="fgl-divider" /> {/* */}

      <Projects />

      <footer id="contacto" className="fgl-footer">
        © 2026 Felipe Gutiérrez Leyton
      </footer>

    </div>
  );
}