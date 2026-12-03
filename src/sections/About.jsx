import WatterEffect from "../components/WatterEffect/WatterEffect";

export default function About() {
  return (
    <section className="about-section" id="about">
      <WatterEffect />

      <div className="about-content">
        <span className="about-eyebrow">
          CONOCE MÁS SOBRE MÍ
        </span>

        <h2 className="about-title">
          Más allá del código,
          <span> las ideas toman forma.</span>
        </h2>

        <div className="about-description">
          <p>
            Soy Felipe Gutiérrez, Analista Programador
            Computacional, interesado en el desarrollo de
            software y la creación de soluciones digitales.
          </p>

          <p>
            Me motiva transformar ideas en proyectos
            funcionales, explorar nuevas tecnologías y
            construir herramientas que aporten valor
            mediante la programación.
          </p>
        </div>

        <div className="about-highlight">
          <span className="about-highlight-line" />
          <p>
            Analizar, desarrollar y convertir ideas
            en soluciones.
          </p>
        </div>
      </div>
    </section>
  );
}
