import "./SectionWrapper.css";

function SectionWrapper({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-heading`}>
      <div className="container">
        {(eyebrow || title) && (
          <div className="section__header">
            {eyebrow && <p className="section__eyebrow">{eyebrow}</p>}
            {title && (
              <h2 id={`${id}-heading`} className="section__title">
                {title}
              </h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export default SectionWrapper;
