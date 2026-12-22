import { FiArrowUp } from 'react-icons/fi';

function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} Badr Eddine El Hannach. Built with React.js and CSS3.
        </p>

        <nav className="footer__links" aria-label="Footer navigation">
          <a href="#about" className="footer__link">
            About
          </a>
          <a href="#projects" className="footer__link">
            Projects
          </a>
          <a href="#skills" className="footer__link">
            Skills
          </a>
          <a href="#contact" className="footer__link">
            Contact
          </a>
          <button
            type="button"
            className="footer__top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Top</span>
            <FiArrowUp aria-hidden="true" />
          </button>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
