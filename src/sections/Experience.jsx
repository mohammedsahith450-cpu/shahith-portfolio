import { experience } from "../data/resumeData";
import SectionWrapper from "../components/layout/SectionWrapper";
import ExperienceItem from "../components/ui/ExperienceItem";
import "./Experience.css";

function Experience() {
  return (
    <SectionWrapper id="experience" eyebrow="Experience" title="Work Experience">
      <ul className="experience-list">
        {experience.map((item) => (
          <ExperienceItem key={item.id} item={item} />
        ))}
      </ul>
    </SectionWrapper>
  );
}

export default Experience;
