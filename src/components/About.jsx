const PILLARS = [
  {
    title: 'Background',
    text: 'Trained in Development Digital with a specialization in Website Creation (Bac+2), complemented by hands-on professional experience at STE.INFO SERVICES from 2021 to 2026.',
  },
  {
    title: 'Frontend & Backend Focus',
    text: 'Building responsive interfaces with HTML5, CSS3, JavaScript, and React.js, while developing server-side logic and structured databases using PHP, Node.js, and MySQL.',
  },
  {
    title: 'Goals & Passion',
    text: 'Dedicated to continuous learning in modern web technology, writing cleaner code with every project, and contributing to reliable, user-centered digital products.',
  },
];

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-index">01. About Me</span>
          <h2 className="section-title">Building thoughtful web experiences from concept to code</h2>
          <p className="section-subtitle">
            An introduction to my background, interests, and approach as a developing full stack
            web developer.
          </p>
        </div>

        <div className="about__grid">
          <div className="about__narrative reveal">
            <p className="about__lead">
              I am Badr Eddine El Hannach, a beginner web developer deeply passionate about creating
              modern, fast, and interactive websites.
            </p>
            <p className="about__paragraph">
              My journey into technology grew from curiosity about how websites look, respond, and
              communicate with databases behind the scenes. Through my studies in Development Digital
              (Option: Website Creation), I built a solid foundation in structuring clear user
              interfaces and understanding complete web workflows.
            </p>
            <p className="about__paragraph">
              On the frontend, I enjoy crafting layouts that adapt seamlessly across mobile, tablet,
              and desktop screens using clean CSS and React.js components. On the backend, I am
              motivated by the logic that powers dynamic features—connecting applications to MySQL
              databases with PHP and Node.js.
            </p>
            <p className="about__paragraph">
              My goal is to keep growing as a Junior Full Stack Web Developer, sharpen my
              problem-solving skills on real-world projects, and collaborate on software that solves
              practical everyday needs.
            </p>
          </div>

          <div className="about__pillars reveal">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="about__pillar">
                <h3 className="about__pillar-title">{pillar.title}</h3>
                <p className="about__pillar-text">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
