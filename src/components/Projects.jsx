import { useEffect, useState } from 'react';
import { FaGithub, FaLayerGroup } from 'react-icons/fa';
import { FiExternalLink, FiX } from 'react-icons/fi';

const PROJECTS = [
  {
    id: 'fitness-ecommerce',
    category: 'E-commerce',
    title: 'Fitness E-commerce Website',
    description:
      'A responsive online store concept dedicated to fitness gear, training equipment, and athletic essentials with clean product presentation and straightforward browsing.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    image: '/assets/aistudio/nutpro_ebfcea06.png',
    imageAlt: 'Screenshot of the Pro Nutrition fitness e-commerce website hero section',
    scope: 'Responsive Storefront Concept',
    liveUrl: 'https://nutpro-ten.vercel.app/',
    githubUrl: 'https://github.com/badreddine-elhannach',
    highlights: [
      'Clean product grid designed for mobile, tablet, and desktop viewports.',
      'Clear product hierarchy highlighting equipment details and pricing layout.',
      'Focused navigation structure for effortless category browsing.',
    ],
  },
  {
    id: 'energy-drink-ecommerce',
    category: 'E-commerce',
    title: 'Energy Drink E-commerce Website',
    description:
      'A bold, dark-themed beverage storefront built to showcase chilled energy drink collections with strong visual contrast, smooth transitions, and modern product cards.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    image: '/assets/aistudio/energy_drinks_61c1af60.png',
    imageAlt: 'Screenshot of the Beast Vault Monster energy drink e-commerce website',
    scope: 'Product Showcase & E-commerce Layout',
    liveUrl: 'https://monster-drinks.vercel.app/',
    githubUrl: 'https://github.com/badreddine-elhannach',
    highlights: [
      'High-contrast product photography presentation tailored to a beverage brand.',
      'Interactive UI transitions enhancing browsing across product editions.',
      'Structured backend-ready catalog schema modeled with PHP and MySQL.',
    ],
  },
  {
    id: 'personal-portfolio',
    category: 'Portfolio',
    title: 'Personal Portfolio Website',
    description:
      'This personal portfolio built strictly with React.js and pure CSS3, combining dark navy glassmorphism, scroll animations, typing effects, and reusable components.',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'React Icons'],
    image: '/assets/aistudio/portfolio_12dadbc8.png',
    imageAlt: 'Screenshot of Badr Eddine El Hannach personal developer portfolio website',
    scope: 'Personal Developer Portfolio',
    liveUrl: 'https://badr-portflio.vercel.app/',
    githubUrl: 'https://github.com/badreddine-elhannach',
    highlights: [
      'Reusable functional React components powered by useState and useEffect.',
      'Pure CSS3 styling with glassmorphism, custom properties, and responsive grids.',
      'Accessible keyboard navigation, reduced-motion support, and interactive modals.',
    ],
  },
];

const FILTERS = ['All', 'E-commerce', 'Portfolio'];

function ProjectCard({ project, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="project-card reveal is-visible">
      <button
        type="button"
        className="project-card__media-btn"
        onClick={() => onSelect(project)}
        aria-label={`Preview details for ${project.title}`}
      >
        {!imgFailed ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            className="project-card__image"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="image-fallback">
            <FaLayerGroup className="image-fallback__icon" aria-hidden="true" />
            <span className="image-fallback__label">{project.title}</span>
          </div>
        )}
      </button>

      <div className="project-card__body">
        <span className="project-card__category">{project.category}</span>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
        <p className="project-card__stack">{project.technologies.join(' · ')}</p>

        <div className="project-card__actions">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-compact"
            aria-label={`Open live demo for ${project.title}`}
          >
            <FiExternalLink aria-hidden="true" />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-compact"
            aria-label={`Open GitHub for ${project.title}`}
          >
            <FaGithub aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects__toolbar reveal">
          <div className="section-header">
            <span className="section-index">02. Projects</span>
            <h2 className="section-title">Selected web development projects</h2>
            <p className="section-subtitle">
              Practical builds focused on responsive layouts, visual clarity, and clean component
              architecture.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-tab ${activeFilter === filter ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close project preview"
              onClick={() => setSelectedProject(null)}
            >
              <FiX />
            </button>

            <div className="modal-image-wrap">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="modal-image"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="modal-body">
              <p className="modal-category">{selectedProject.category}</p>
              <h3 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h3>
              <p className="modal-description">{selectedProject.description}</p>

              <div className="modal-details">
                <div>
                  <p className="modal-detail-label">Project Scope</p>
                  <p className="modal-detail-value">{selectedProject.scope}</p>
                </div>
                <div>
                  <p className="modal-detail-label">Technologies Used</p>
                  <p className="modal-detail-value">{selectedProject.technologies.join(' · ')}</p>
                </div>
              </div>

              <ul className="modal-highlights">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="modal-actions">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-compact"
                >
                  <FiExternalLink aria-hidden="true" />
                  Live Demo
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-compact"
                >
                  <FaGithub aria-hidden="true" />
                  Open GitHub
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-compact"
                  onClick={() => setSelectedProject(null)}
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
