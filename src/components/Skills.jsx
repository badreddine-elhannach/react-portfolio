import { useEffect, useRef, useState } from 'react';
import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaLaptopCode,
  FaNodeJs,
  FaPhp,
  FaReact,
} from 'react-icons/fa';

const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'HTML5', level: 'Strong', scale: 0.9, Icon: FaHtml5 },
      { name: 'CSS3', level: 'Strong', scale: 0.86, Icon: FaCss3Alt },
      { name: 'JavaScript', level: 'Proficient', scale: 0.8, Icon: FaJs },
      { name: 'React.js', level: 'Proficient', scale: 0.78, Icon: FaReact },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { name: 'PHP', level: 'Proficient', scale: 0.76, Icon: FaPhp },
      { name: 'Node.js', level: 'Working', scale: 0.7, Icon: FaNodeJs },
      { name: 'MySQL', level: 'Proficient', scale: 0.78, Icon: FaDatabase },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { name: 'Git', level: 'Proficient', scale: 0.78, Icon: FaGitAlt },
      { name: 'GitHub', level: 'Proficient', scale: 0.8, Icon: FaGithub },
      { name: 'Visual Studio Code', level: 'Strong', scale: 0.88, Icon: FaLaptopCode },
    ],
  },
];

function Skills() {
  const gridRef = useRef(null);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    const element = gridRef.current;
    if (!element) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setBarsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-index">04. Skills</span>
          <h2 className="section-title">Technical toolkit</h2>
          <p className="section-subtitle">
            Core frontend, backend, and workflow tools I use to design, build, and maintain web
            projects.
          </p>
        </div>

        <div ref={gridRef} className="skills__grid">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className={`glass-panel skill-group ${barsVisible ? 'is-visible' : ''}`}
            >
              <div className="skill-group__header">
                <h3 className="skill-group__title">{group.title}</h3>
                <span className="skill-group__count">{group.items.length} skills</span>
              </div>

              <div className="skill-list">
                {group.items.map((skill, index) => {
                  const IconComponent = skill.Icon;
                  return (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-item__row">
                        <span className="skill-item__name-wrap">
                          <span className="skill-item__icon" aria-hidden="true">
                            <IconComponent />
                          </span>
                          <span>{skill.name}</span>
                        </span>
                        <span className="skill-item__level">{skill.level}</span>
                      </div>
                      <div className="skill-bar__track" aria-hidden="true">
                        <div
                          className="skill-bar__fill"
                          style={{
                            '--skill-scale': skill.scale,
                            transitionDelay: `${index * 90}ms`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
