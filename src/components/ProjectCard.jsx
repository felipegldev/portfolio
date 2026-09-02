export default function ProjectCard({ project }) {
  const { title, description, stack, type, demoUrl, repoUrl, downloadUrl, videoUrl, thumbnail } = project;

  return (
    <article className="fgl-card">
      <div className="fgl-card-media">
        {type === 'web' || type === 'flutter-web' ? (
          demoUrl ? (
            <iframe
              src={demoUrl}
              title={title}
              loading="lazy"
              className="fgl-card-iframe"
            />
          ) : (
            <div className="fgl-card-placeholder" />
          )
        ) : videoUrl ? (
          <video src={videoUrl} muted loop playsInline autoPlay className="fgl-card-video" />
        ) : thumbnail ? (
          <img src={thumbnail} alt={title} className="fgl-card-thumb" />
        ) : (
          <div className="fgl-card-placeholder" />
        )}
      </div>

      <div className="fgl-card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="fgl-card-tags">
          {stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <div className="fgl-card-actions">
          {demoUrl && (type === 'web' || type === 'flutter-web') && (
            <a href={demoUrl} target="_blank" rel="noreferrer">Ver demo en vivo</a>
          )}
          {downloadUrl && <a href={downloadUrl} target="_blank" rel="noreferrer">Descargar</a>}
          {repoUrl && <a href={repoUrl} target="_blank" rel="noreferrer">Repositorio</a>}
        </div>
      </div>
    </article>
  );
}