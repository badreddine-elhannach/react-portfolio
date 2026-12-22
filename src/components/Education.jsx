const EDUCATION_ITEMS = [
  {
    id: 'development-digital',
    title: 'Development Digital',
    option: 'Website Creation',
    level: 'Bac+2',
    summary:
      'Focused academic training in modern web development covering interface design, responsive front-end layouts, dynamic server-side programming, database fundamentals, and structured project workflows.',
    focus: 'Frontend & Backend Fundamentals',
  },
];

function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-index">03. Education</span>
          <h2 className="section-title">Academic background</h2>
          <p className="section-subtitle">
            Formal training centered on digital development and building complete websites.
          </p>
        </div>

        <div className="timeline">
          {EDUCATION_ITEMS.map((item) => (
            <article key={item.id} className="timeline-item reveal">
              <span className="timeline-marker" aria-hidden="true" />
              <div className="glass-panel timeline-card">
                <div className="timeline-card__top">
                  <h3 className="timeline-card__title">{item.title}</h3>
                  <span className="timeline-card__period">Level: {item.level}</span>
                </div>
                <p className="timeline-card__meta">Option: {item.option}</p>
                <p className="timeline-card__description">{item.summary}</p>
                <div className="timeline-card__facts">
                  <div>
                    <p className="timeline-fact__label">Program</p>
                    <p className="timeline-fact__value">{item.title}</p>
                  </div>
                  <div>
                    <p className="timeline-fact__label">Option</p>
                    <p className="timeline-fact__value">{item.option}</p>
                  </div>
                  <div>
                    <p className="timeline-fact__label">Academic Level</p>
                    <p className="timeline-fact__value">{item.level}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
