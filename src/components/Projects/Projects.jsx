import { PROJECTS } from '../../data/project';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="proyectos" className="fgl-section">
      <h2>Proyectos</h2>
      {PROJECTS.length === 0 ? (
        <p>Aún no hay proyectos publicados. Esta sección va a mostrar tu trabajo destacado a medida que lo vayas subiendo.</p>
      ) : (
        <div className="fgl-project-grid">
          {PROJECTS.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      )}
    </section>
  );
}