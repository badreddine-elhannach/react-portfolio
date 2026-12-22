import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiCheck, FiCheckCircle, FiCopy, FiMail, FiSend } from 'react-icons/fi';

const CONTACT_EMAIL = 'badreddineelhannach@gmail.com';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedDraft, setSubmittedDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedDraft(null);
      return;
    }

    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    setErrors({});
    setSubmittedDraft({
      name: formData.name.trim(),
      mailtoUrl: `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`,
    });
    setFormData(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = CONTACT_EMAIL;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      tempInput.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-index">06. Contact</span>
          <h2 className="section-title">Let us get in touch</h2>
          <p className="section-subtitle">
            Interested in discussing a web project, internship, or junior developer opportunity? Send
            a message using the form or reach out directly by email.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info reveal">
            <p className="contact__intro">
              I am always glad to connect with developers, teams, and clients looking for a
              motivated Junior Full Stack Web Developer focused on clean, responsive web
              experiences.
            </p>

            <div className="contact__channels">
              <div>
                <p className="contact__channel-label">Direct Email</p>
                <div className="contact__email-row">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="contact__email-link">
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    className="contact__copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div>
                <p className="contact__channel-label">Social Links</p>
                <div className="contact__social-list">
                  <a
                    href="https://github.com/badreddine-elhannach"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-link"
                  >
                    <FaGithub aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/badreddine-el-hannach-"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-link"
                  >
                    <FaLinkedin aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="contact__social-link">
                    <FiMail aria-hidden="true" />
                    <span>Send Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form
            className="glass-panel contact-form reveal"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
          >
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="name"
                />
                {errors.name && (
                  <span className="form-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  autoComplete="email"
                />
                {errors.email && (
                  <span className="form-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className="form-input"
                placeholder="Project inquiry or collaboration"
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && (
                <span className="form-error" role="alert">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <span className="form-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <FiSend aria-hidden="true" />
                Send Message
              </button>
            </div>

            {submittedDraft && (
              <div className="form-feedback" role="status" aria-live="polite">
                <FiCheckCircle className="form-feedback__icon" aria-hidden="true" />
                <span>
                  Thank you, {submittedDraft.name}. Your message is ready to send via email —{' '}
                  <a href={submittedDraft.mailtoUrl} className="form-feedback__link">
                    open your email client
                  </a>{' '}
                  to deliver it directly to {CONTACT_EMAIL}.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
