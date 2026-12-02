import React, { useState } from "react";
import { profile, projects, skills } from "./portfolio.js";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleMenuKeyDown(event) {
    if (event.key === "Escape") closeMenu();
  }

  return (
    <header className="site-header" onKeyDown={handleMenuKeyDown}>
      <a className="wordmark" href="#home" onClick={closeMenu}>
        JVM <span>Sujeethan</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`primary-navigation${menuOpen ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navigation.map((item) => (
          <a href={item.href} key={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Portrait() {
  const photoUrl = profile.photo
    ? `${import.meta.env.BASE_URL}${profile.photo}`
    : "";

  return (
    <div className="portrait-frame">
      {photoUrl ? (
        <img className="portrait-image" src={photoUrl} alt={profile.photoAlt} />
      ) : (
        <div className="portrait-placeholder" aria-label={profile.photoAlt}>
          <span>{profile.initials}</span>
          <small>Portrait coming soon</small>
        </div>
      )}
      <span className="portrait-caption">Developer · Problem solver</span>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const imageUrl = `${import.meta.env.BASE_URL}${project.image}`;

  return (
    <article className="project-card">
      <a
        className="project-image-link"
        href={project.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${project.title} live project`}
      >
        <img
          className="project-image"
          src={imageUrl}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
      </a>
      <div className="project-information">
        <div className="project-heading">
          <h3>{project.title}</h3>
          <span aria-hidden="true" className="project-arrow">
            ↗
          </span>
        </div>
        <p>{project.description}</p>
        {project.tags.length > 0 && (
          <ul className="tag-list" aria-label={`${project.title} technologies`}>
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <a className="project-link" href={project.url} target="_blank" rel="noreferrer">
          View Live Project <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Full-stack developer · Open to internships</p>
            <h1>
              Hi, I’m
              <br />
              <span>JVM Sujeethan.</span>
            </h1>
            <p className="hero-description">
              I build full-stack web applications that solve practical problems,
              from local commerce to warehouse booking.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View Projects <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-secondary"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Curious by nature. Practical by design.</span>
            </div>
          </div>
          <Portrait />
          <span className="hero-index" aria-hidden="true">01 / 04</span>
        </section>

        <section className="about section-shell" id="about">
          <div className="section-label">
            <span>01</span>
            <span>About me</span>
          </div>
          <div className="about-content">
            <h2>
              Building useful things
              <br />
              for the <em>real world.</em>
            </h2>
            <div className="about-details">
              <p>
                I’m JVM Sujeethan, a developer who enjoys turning practical
                challenges into thoughtful web applications. I work across the
                stack, keep learning through hands-on projects, and am currently
                looking for a developer internship where I can contribute and grow.
              </p>
              <h3>Tools I work with</h3>
              <ul className="skill-list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="projects-section section-shell" id="projects">
          <div className="section-label">
            <span>02</span>
            <span>Selected work</span>
          </div>
          <div className="projects-intro">
            <div>
              <h2>Projects with a purpose.</h2>
              <p>A collection of practical builds and experiments from my journey.</p>
            </div>
            <span className="project-count">({String(projects.length).padStart(2, "0")})</span>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="section-label">
            <span>03</span>
            <span>Get in touch</span>
          </div>
          <div className="contact-content">
            <p className="eyebrow"><span /> Have an opportunity?</p>
            <h2>Let’s build something <em>meaningful.</em></h2>
            <p>
              I’m open to developer internship opportunities and conversations
              about building useful products.
            </p>
            <a
              className="button button-primary"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <span aria-hidden="true">↗</span>
            </a>
            {profile.instagram && (
              <a
                className="instagram-link"
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Instagram ↗
              </a>
            )}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="wordmark" href="#home">JVM <span>Sujeethan</span></a>
        <p>Designed and built with care.</p>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </footer>
    </>
  );
}

export default App;
