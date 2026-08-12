import { personalInfo } from "../data/resumeData";
import SectionWrapper from "../components/layout/SectionWrapper";
import Button from "../components/ui/Button";
import "./Contact.css";

function Contact() {
  return (
    <SectionWrapper id="contact" eyebrow="Contact" title="Get In Touch">
      <div className="contact">
        <p className="contact__text">
          Feel free to reach out for opportunities, collaborations, or just to
          say hello.
        </p>

        <div className="contact__grid">
          <a href={`mailto:${personalInfo.email}`} className="contact__row">
            <span className="contact__row-label">Email</span>
            <span className="contact__row-value">{personalInfo.email}</span>
          </a>
          <a href={`tel:${personalInfo.phone}`} className="contact__row">
            <span className="contact__row-label">Phone</span>
            <span className="contact__row-value">{personalInfo.phone}</span>
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer noopener"
            className="contact__row"
          >
            <span className="contact__row-label">GitHub</span>
            <span className="contact__row-value">
              {personalInfo.github.replace("https://", "")}
            </span>
          </a>
          {personalInfo.linkedin && (
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="contact__row"
            >
              <span className="contact__row-label">LinkedIn</span>
              <span className="contact__row-value">
                {personalInfo.linkedin.replace("https://", "")}
              </span>
            </a>
          )}
        </div>

        <div className="contact__cta">
          <Button href={`mailto:${personalInfo.email}`} variant="primary">
            Email Me →
          </Button>
        </div>

        <p className="contact__location">{personalInfo.location}</p>
      </div>
    </SectionWrapper>
  );
}

export default Contact;
