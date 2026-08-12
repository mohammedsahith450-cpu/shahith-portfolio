import Button from "./Button";
import "./ProjectCard.css";

function ProjectCard({ project, index }) {
  const {
    name,
    summary,
    features,
    metrics,
    stack,
    liveUrl,
    githubUrl,
    isPlaceholder,
  } = project;

  return (
    <article className="project-card">
      <span className="project-card__index">
        {String(index + 1).padStart(2, "0")}
      </span>

      <h3 className="project-card__title">{name}</h3>

      {isPlaceholder ? (
        <p className="project-card__placeholder">
          Description pending — verified purpose and feature details for this
          project haven't been added yet.
        </p>
      ) : (
        <p className="project-card__summary">{summary}</p>
      )}

      {metrics && metrics.length > 0 && (
        <div className="project-card__metrics">
          {metrics.map((metric) => (
            <div className="project-card__metric" key={metric.label}>
              <span className="project-card__metric-value">{metric.value}</span>
              <span className="project-card__metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
      )}

      {features && features.length > 0 && (
        <ul className="project-card__features">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      )}

      {stack && stack.length > 0 && (
        <div className="project-card__stack">
          {stack.map((tech) => (
            <span key={tech} className="project-card__chip">
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="project-card__actions">
        {liveUrl && (
          <Button href={liveUrl} target="_blank" variant="primary">
            View Live Demo →
          </Button>
        )}
        {githubUrl && (
          <Button href={githubUrl} target="_blank" variant="secondary">
            View Code
          </Button>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
