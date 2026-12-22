import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaUser } from 'react-icons/fa';
import { FiDownload, FiMail } from 'react-icons/fi';

const ROLES = [
  'Junior Full Stack Web Developer',
  'Frontend & React.js Developer',
  'PHP, Node.js & MySQL Developer',
  'Responsive Web Interface Builder',
];

const PROFILE_IMAGE = '/assets/aistudio/Portrait_professionnel_monochrome_en_studio_da132522.png';

const HERO_FACTS = [
  { label: 'Education', value: 'Bac+2 · Development Digital' },
  { label: 'Specialization', value: 'Website Creation' },
  { label: 'Experience', value: 'STE.INFO SERVICES · 2021–2026' },
  { label: 'Focus', value: 'Frontend & Backend Web' },
];

const buildPrintableCv = () => `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CV — Badr Eddine El Hannach</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0 0 6px; font-size: 28px; letter-spacing: -0.02em; }
    .role { color: #1d4ed8; font-size: 16px; font-weight: 600; margin-bottom: 10px; }
    .contact { font-size: 14px; color: #475569; margin-bottom: 28px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; margin-top: 28px; }
    h3 { margin: 12px 0 2px; font-size: 16px; }
    .meta { font-size: 13px; color: #475569; margin-bottom: 6px; }
    ul { margin: 8px 0 0 18px; padding: 0; }
    li { margin-bottom: 5px; font-size: 14px; }
    p { font-size: 14px; margin: 6px 0; }
  </style>
</head>
<body>
  <h1>BADR EDDINE EL HANNACH</h1>
  <div class="role">Junior Full Stack Web Developer</div>
  <div class="contact">Email: badreddineelhannach@gmail.com · GitHub: github.com/badreddine-elhannach · LinkedIn: linkedin.com/in/badreddine-el-hannach-</div>

  <h2>Profile</h2>
  <p>Passionate Junior Full Stack Web Developer focused on creating modern, responsive, and interactive web applications across both frontend and backend technologies.</p>

  <h2>Education</h2>
  <h3>Development Digital — Option: Website Creation</h3>
  <div class="meta">Level: Bac+2</div>

  <h2>Experience</h2>
  <h3>STE.INFO SERVICES</h3>
  <div class="meta">2021–2026</div>

  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Frontend:</strong> HTML5, CSS3, JavaScript, React.js</li>
    <li><strong>Backend:</strong> PHP, Node.js, MySQL</li>
    <li><strong>Tools:</strong> Git, GitHub, Visual Studio Code</li>
  </ul>

  <h2>Projects</h2>
  <ul>
    <li><strong>Fitness E-commerce Website:</strong> Modern responsive online storefront concept for fitness equipment and nutrition.</li>
    <li><strong>Energy Drink E-commerce Website:</strong> Product-focused e-commerce showcase featuring interactive catalog browsing.</li>
    <li><strong>Personal Portfolio Website:</strong> Responsive dark-themed React portfolio built with pure CSS3 animations.</li>
  </ul>
</body>
</html>`;

function SpotlightFactCard({ label, value }) {
  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div className="hero__strip-card" onMouseMove={handleMouseMove}>
      <span className="hero__strip-label">{label}</span>
      <span className="hero__strip-value">{value}</span>
    </div>
  );
}

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  // Typing animation for job titles
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const currentRole = ROLES[roleIndex];

    if (prefersReduced) {
      setDisplayedText(ROLES[0]);
      return undefined;
    }

    let timeoutId;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1900);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 36);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  const handleDownloadCv = () => {
    const blob = new Blob([buildPrintableCv()], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'BADR_EDDINE_EL_HANNACH_CV.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="home" className="hero hero--magic">
      <div className="hero__dot-grid" aria-hidden="true" />
      <div className="hero__aurora" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__eyebrow hero-blur-fade" style={{ '--delay': '40ms' }}>
              Junior Full Stack Web Developer
            </p>
            <h1 className="hero__name hero__name--shimmer hero-blur-fade" style={{ '--delay': '110ms' }}>
              BADR EDDINE EL HANNACH
            </h1>
            <div className="hero__typing-row hero-blur-fade" style={{ '--delay': '180ms' }} aria-live="polite">
              <span className="hero__typing-text">{displayedText}</span>
              <span className="hero__cursor" aria-hidden="true" />
            </div>
            <p className="hero__bio hero-blur-fade" style={{ '--delay': '250ms' }}>
              I build clean, responsive, and interactive websites with attention to usability,
              visual clarity, and maintainable code. Driven by curiosity across both frontend
              interfaces and backend systems, I turn ideas into dependable web experiences.
            </p>

            <div className="hero__actions hero-blur-fade" style={{ '--delay': '320ms' }}>
              <button
                type="button"
                className="btn btn-primary btn-shimmer"
                onClick={handleDownloadCv}
              >
                <FiDownload aria-hidden="true" />
                <span>Download CV</span>
              </button>
              <a href="#contact" className="btn btn-secondary btn-magic-ghost">
                <FiMail aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero__socials hero-blur-fade" style={{ '--delay': '390ms' }} aria-label="Social profiles">
              <a
                href="https://github.com/badreddine-elhannach"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="GitHub"
              >
                <FaGithub className="hero__social-icon" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/badreddine-el-hannach-"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="hero__social-icon" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:badreddineelhannach@gmail.com"
                className="hero__social-link"
                aria-label="Send email to badreddineelhannach@gmail.com"
              >
                <FiMail className="hero__social-icon" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="hero__media hero-blur-fade" style={{ '--delay': '180ms' }}>
            <div className="hero__portrait-beam">
              <div className="hero__portrait-frame has-photo">
                {!imgFailed ? (
                  <img
                    src={PROFILE_IMAGE}
                    alt="Portrait of Badr Eddine El Hannach, Junior Full Stack Web Developer"
                    className="hero__portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="image-fallback" role="img" aria-label="Badr Eddine El Hannach">
                    <FaUser className="image-fallback__icon" aria-hidden="true" />
                    <span className="image-fallback__label">Badr Eddine El Hannach</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="hero__strip hero-blur-fade" style={{ '--delay': '440ms' }}>
          {HERO_FACTS.map((fact) => (
            <SpotlightFactCard key={fact.label} label={fact.label} value={fact.value} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
