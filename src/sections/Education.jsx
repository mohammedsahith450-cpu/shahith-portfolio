import { education } from "../data/resumeData";
import SectionWrapper from "../components/layout/SectionWrapper";
import "./Education.css";

function Education() {
  return (
    <SectionWrapper id="education" eyebrow="Education" title="Academic Background">
      <div className="education-list">
        {education.map((item, index) => (
          <div className="education-card" key={item.id}>
            <span className="education-card__index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="education-card__body">
              <h3 className="education-card__degree">{item.degree}</h3>
              <p className="education-card__institution">{item.institution}</p>
              <span className="education-card__duration">{item.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Education;
