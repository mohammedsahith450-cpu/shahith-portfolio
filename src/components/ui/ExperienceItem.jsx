import "./ExperienceItem.css";

function ExperienceItem({ item }) {
  const { role, company, duration, points } = item;

  return (
    <li className="experience-item">
      <div className="experience-item__marker" aria-hidden="true" />
      <div className="experience-item__content">
        <div className="experience-item__head">
          <h3 className="experience-item__role">{role}</h3>
          <span className="experience-item__duration">{duration}</span>
        </div>
        <p className="experience-item__company">{company}</p>
        <ul className="experience-item__points">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default ExperienceItem;
