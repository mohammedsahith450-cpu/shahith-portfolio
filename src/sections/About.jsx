import { personalInfo, education } from "../data/resumeData";
import SectionWrapper from "../components/layout/SectionWrapper";
import "./About.css";

function About() {
  const currentEducation = education[0];

  return (
    <SectionWrapper id="about" eyebrow="About" title="Professional Summary">
      <div className="about">
        <p className="about__text">{personalInfo.summary}</p>
        {currentEducation && (
          <p className="about__direction">
            Currently pursuing {currentEducation.degree} at{" "}
            {currentEducation.institution} ({currentEducation.duration}).
          </p>
        )}
      </div>
    </SectionWrapper>
  );
}

export default About;
