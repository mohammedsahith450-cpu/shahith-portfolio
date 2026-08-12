import { personalInfo } from "../../data/resumeData";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">
          © {year} {personalInfo.name}. All rights reserved.
        </p>
        <div className="footer__links">
          <a href={`mailto:${personalInfo.email}`} className="footer__link">
            Email
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer noopener"
            className="footer__link"
          >
            GitHub
          </a>
          <a href="#top" className="footer__link">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
