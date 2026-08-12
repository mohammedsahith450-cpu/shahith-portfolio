import { skills } from "../data/resumeData";
import SectionWrapper from "../components/layout/SectionWrapper";
import SkillBadge from "../components/ui/SkillBadge";
import "./Skills.css";

function Skills() {
  const categories = Object.entries(skills);

  return (
    <SectionWrapper id="skills" eyebrow="Skills" title="What I Work With">
      <div className="skills-grid">
        {categories.map(([category, items], index) => (
          <div className="skills-grid__group" key={category}>
            <div className="skills-grid__group-head">
              <span className="skills-grid__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="skills-grid__category">{category}</h3>
            </div>
            <div className="skills-grid__badges">
              {items.map((skill) => (
                <SkillBadge key={skill} label={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Skills;
