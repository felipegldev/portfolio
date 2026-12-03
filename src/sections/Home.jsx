export default function Home() {
return (
<section className="home-section" id="home">
    <div className="home-content">
    <span className="home-eyebrow">
        PORTFOLIO · 2026
    </span>

    <h1 className="home-title">
        Hola, soy <span>Felipe Gutiérrez.</span>
    </h1>

    <h2 className="home-subtitle">
        Analista Programador Computacional
    </h2>

    <p className="home-description">
        Desarrollo soluciones digitales, aplicaciones y
        herramientas que buscan transformar ideas en
        experiencias funcionales.
    </p>

    <div className="home-actions">
        <a href="#work" className="home-button home-button-primary">
        Ver proyectos
        </a>

        <a href="#contact" className="home-button home-button-secondary">
        Contactarme
        </a>
    </div>
    </div>

    <div className="home-decoration" aria-hidden="true">
    <span>FGL</span>
    </div>
</section>
);
}
