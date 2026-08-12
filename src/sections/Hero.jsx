import { personalInfo, resumeFile, skills } from "../data/resumeData";
import Button from "../components/ui/Button";
import "./Hero.css";

const skillCount = Object.values(skills).flat().length;
const categoryCount = Object.keys(skills).length;

function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container hero__grid">
        <div className="hero__main">
          <p className="hero__eyebrow">{personalInfo.headline}</p>
          <h1 className="hero__name">{personalInfo.name}</h1>
          <p className="hero__summary">{personalInfo.summary}</p>

          <div className="hero__actions">
            <Button href="#projects" variant="primary">
              View Projects
            </Button>
            <Button href={resumeFile.path} download variant="secondary">
              Download Resume
            </Button>
            <Button href="#contact" variant="ghost">
              Contact Me →
            </Button>
          </div>

          <p className="hero__location">{personalInfo.location}</p>
        </div>

        <div className="hero__panel" aria-hidden="true">
          <div className="hero__panel-header">
            <span className="hero__panel-dot" />
            <span className="hero__panel-dot" />
            <span className="hero__panel-dot" />
            <span className="hero__panel-label">profile.json</span>
          </div>
          <div className="hero__panel-body">
            <div className="hero__panel-row">
              <span className="hero__panel-key">role</span>
              <span className="hero__panel-value">"AI &amp; Data Science"</span>
            </div>
            <div className="hero__panel-row">
              <span className="hero__panel-key">skill_categories</span>
              <span className="hero__panel-value">{categoryCount}</span>
            </div>
            <div className="hero__panel-row">
              <span className="hero__panel-key">tracked_skills</span>
              <span className="hero__panel-value">{skillCount}</span>
            </div>
            <div className="hero__panel-row">
              <span className="hero__panel-key">projects_shipped</span>
              <span className="hero__panel-value">4</span>
            </div>
            <div className="hero__panel-bars" role="presentation">
              <span className="hero__panel-bar" style={{ "--h": "38%" }} />
              <span className="hero__panel-bar" style={{ "--h": "64%" }} />
              <span className="hero__panel-bar" style={{ "--h": "52%" }} />
              <span className="hero__panel-bar" style={{ "--h": "81%" }} />
              <span className="hero__panel-bar" style={{ "--h": "45%" }} />
              <span className="hero__panel-bar" style={{ "--h": "70%" }} />
              <span className="hero__panel-bar" style={{ "--h": "58%" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
