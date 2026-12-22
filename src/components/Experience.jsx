const EXPERIENCE_ITEMS = [
  {
    id: 'ste-info-services',
    company: 'STE.INFO SERVICES',
    period: '2021–2026',
    role: 'Professional Experience',
    description:
      'Gained practical workplace experience at STE.INFO SERVICES over the 2021–2026 period, strengthening technical discipline, problem-solving reliability, and day-to-day collaboration in an IT services environment.',
    details: [
      { label: 'Organization', value: 'STE.INFO SERVICES' },
      { label: 'Period', value: '2021–2026' },
      { label: 'Environment', value: 'IT & Digital Services' },
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-index">05. Experience</span>
          <h2 className="section-title">Professional experience</h2>
          <p className="section-subtitle">
            Work history and ongoing experience shaping my practical approach to technology and
            service delivery.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCE_ITEMS.map((item) => (
            <article key={item.id} className="timeline-item reveal">
              <span className="timeline-marker" aria-hidden="true" />
              <div className="glass-panel timeline-card">
                <div className="timeline-card__top">
                  <h3 className="timeline-card__title">{item.company}</h3>
                  <span className="timeline-card__period">{item.period}</span>
                </div>
                <p className="timeline-card__meta">{item.role}</p>
                <p className="timeline-card__description">{item.description}</p>

                <div className="timeline-card__facts">
                  {item.details.map((detail) => (
                    <div key={detail.label}>
                      <p className="timeline-fact__label">{detail.label}</p>
                      <p className="timeline-fact__value">{detail.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
