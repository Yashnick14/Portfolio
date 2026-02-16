import { useEffect } from 'react';
import Particles from './components/Particles.jsx';

export default function App() {
  useEffect(() => {
    // Smooth scrolling
    const anchorHandler = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    document.addEventListener('click', anchorHandler);

    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, observerOptions);

    const fadeEls = Array.from(document.querySelectorAll('.fade-in'));
    fadeEls.forEach((el) => observer.observe(el));

    // Active nav link on scroll
    const onScroll = () => {
      const sections = document.querySelectorAll('section');
      const navLinks = document.querySelectorAll('nav a');

      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          current = section.getAttribute('id') || '';
        }
      });

      navLinks.forEach((link) => {
        link.style.color = 'var(--text)';
        if (link.getAttribute('href') === `#${current}`) {
          link.style.color = 'var(--primary)';
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      document.removeEventListener('click', anchorHandler);
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Full-screen background particles */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -2 }}>
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      <nav>
        <div className="container">
          <div className="logo">YR</div>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#education">Education</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Yashnick Ravindrarajah</h1>
              <h2>DevOps Enthusiast</h2>
              <p>
                Computer Science undergraduate passionate about DevOps practices and full-stack development,
                with a strong focus on building scalable, modern solutions.
              </p>

              <div className="cta-buttons">
                <a href="/cv/cv.pdf" download="Yashnick_Ravindrarajah_CV.pdf" className="btn btn-cv">
                  Download CV
                </a>
                <a
                  href="https://www.linkedin.com/in/yashnick-ravindrarajah"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="profile-picture-section">
                <div className="profile-picture-container">
                  <div className="profile-picture-glow"></div>
                  <img src="/Images/dp2.JPEG" alt="Yashnick Ravindrarajah" className="profile-picture" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="container">
          <h2 className="section-title fade-in">Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/aws.png" alt="AWS" style={{ width: 40, height: 40 }} />
              </div>
              <div>AWS</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain.svg"
                  alt="Docker"
                  style={{ width: 40, height: 40 }}
                />
              </div>
              <div>Docker</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                  alt="React"
                  style={{ width: 40, height: 40 }}
                />
              </div>
              <div>React</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-plain.svg"
                  alt="Next"
                  style={{ width: 40, height: 40 }}
                />
              </div>
              <div>Next</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/node.png" alt="Node.js" style={{ width: 40, height: 40 }} />
              </div>
              <div>Node.js</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/laravel.png" alt="Laravel" style={{ width: 40, height: 40 }} />
              </div>
              <div>PHP/Laravel</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/mongo.png" alt="MongoDB" style={{ width: 40, height: 40 }} />
              </div>
              <div>MongoDB</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
                  alt="MySQL"
                  style={{ width: 40, height: 40 }}
                />
              </div>
              <div>MySQL</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg"
                  alt="C#"
                  style={{ width: 40, height: 40 }}
                />
              </div>
              <div>C#</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/python.png" alt="Python" style={{ width: 40, height: 40 }} />
              </div>
              <div>Python</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/java.png" alt="Java" style={{ width: 40, height: 40 }} />
              </div>
              <div>Java</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg"
                  alt="Linux"
                  style={{ width: 40, height: 40 }}
                />
              </div>
              <div>Linux</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/html.png" alt="HTML" style={{ width: 40, height: 40 }} />
              </div>
              <div>HTML</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/css.png" alt="CSS" style={{ width: 40, height: 40 }} />
              </div>
              <div>CSS</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/javascript.png" alt="JavaScript" style={{ width: 40, height: 40 }} />
              </div>
              <div>JavaScript</div>
            </div>
            <div className="skill-card fade-in">
              <div className="skill-icon">
                <img src="/Images/typescript.png" alt="TypeScript" style={{ width: 40, height: 40 }} />
              </div>
              <div>TypeScript</div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="container">
          <h2 className="section-title fade-in">Featured Projects</h2>
          <div className="projects-grid">
            <div className="project-card fade-in">
              <div className="project-image-wrapper">
                <img src="/Images/SF.png" alt="STREETFORM Clothing Preview" />
              </div>
              <div className="project-info">
                <div className="project-header">
                  <h3>STREETFORM Clothing</h3>
                </div>
                <p className="project-description">
                  E-commerce platform featuring Sanctum/Jetstream authentication and seamless stripe payment integration.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">Laravel</span>
                  <span className="tech-tag">MySQL</span>
                  <span className="tech-tag">MongoDB</span>
                  <span className="tech-tag">Tailwind CSS</span>
                  <span className="tech-tag">AWS</span>
                </div>
                <div className="project-features">
                  <div className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Real-time Payments</span>
                  </div>
                  <div className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>AWS Deployment</span>
                  </div>
                </div>
                <a href="https://your-streetform-url.vercel.app" target="_blank" rel="noreferrer" className="project-link">
                  <span>View Project</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="project-card fade-in">
              <div className="project-image-wrapper">
                <img src="/Images/EC.png" alt="ExploreConnect Preview" />
              </div>
              <div className="project-info">
                <div className="project-header">
                  <h3>ExploreConnect</h3>
                </div>
                <p className="project-description">
                  Full-stack travel and activity booking platform with Firebase Authentication and seamless stripe payment integration.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">Express</span>
                  <span className="tech-tag">Firebase</span>
                  <span className="tech-tag">Tailwind CSS</span>
                </div>
                <div className="project-features">
                  <div className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Firebase Authentication</span>
                  </div>
                  <div className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Selenium Testing</span>
                  </div>
                </div>
                <a href="https://exploreconnect.onrender.com" target="_blank" rel="noreferrer" className="project-link">
                  <span>View Project</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="project-card fade-in">
              <div className="project-image-wrapper">
                <img src="/Images/AD.png" alt="DigiWorks Studio Preview" />
              </div>
              <div className="project-info">
                <div className="project-header">
                  <h3>DigiWorks Studio</h3>
                </div>
                <p className="project-description">
                  Automated AWS infrastructure for a media company using CloudFormation and 7R migration.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">AWS CloudFormation</span>
                  <span className="tech-tag">NAT Gateway</span>
                  <span className="tech-tag">Site-to-Site VPN</span>
                  <span className="tech-tag">Elastic Beanstalk</span>
                </div>
                <div className="project-features">
                  <div className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>7R Migration Strategy</span>
                  </div>
                  <div className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Infrastructure as Code</span>
                  </div>
                </div>
                <a href="https://github.com/Yashnick14/Digiworks" target="_blank" rel="noreferrer" className="project-link">
                  <span>View Project</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="project-card fade-in">
              <div className="project-image-wrapper">
                <img src="/Images/cinebooking.png" alt="CineBooking Preview" />
              </div>
              <div className="project-info">
                <div className="project-header">
                  <h3>CineBooking</h3>
                </div>
                <p className="project-description">
                  Comprehensive movie ticket booking web application designed to streamline the cinema experience for both users and administrators.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">MongoDB</span>
                  <span className="tech-tag">Stripe</span>
                  <span className="tech-tag">Tailwind CSS</span>
                </div>
                <div className="project-features">
                  <div className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Real-time Booking</span>
                  </div>
                  <div className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Payment Gateway</span>
                  </div>
                </div>
                <a href="https://theatre-lemon.vercel.app/" target="_blank" rel="noreferrer" className="project-link">
                  <span>View Project</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education">
        <div className="container">
          <h2 className="section-title fade-in">Education</h2>
          <div className="education-timeline">
            <div className="timeline-item fade-in">
              <h3>B.Sc (Hons) Computer Science</h3>
              <div className="institution">APIIT | Staffordshire University</div>
              <div className="period">2024 - Present</div>
            </div>
            <div className="timeline-item fade-in">
              <h3>Primary and Secondary Education</h3>
              <div className="institution">Trinity College Kandy</div>
              <div className="period">2010 - 2024</div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <h2 className="section-title fade-in">Get In Touch</h2>
          <div className="contact-intro fade-in">
            <p>
              I'm passionate about cloud engineering, DevOps, and building scalable applications. Whether you have a project in mind
              or just want to connect, feel free to reach out through any of these channels!
            </p>
          </div>
          <div className="contact-grid">
            <a href="mailto:Yashnick514@gmail.com" className="contact-card fade-in" target="_blank" rel="noreferrer">
              <img src="/Images/email.png" className="contact-icon-img" alt="email" />
              <div>
                <div className="contact-label">Email</div>
                <div className="contact-value">Yashnick514@gmail.com</div>
              </div>
            </a>
            <a href="tel:+94771154569" className="contact-card fade-in">
              <img src="/Images/phone-call.png" className="contact-icon-img" alt="call" />
              <div>
                <div className="contact-label">Phone</div>
                <div className="contact-value">077-115-4569</div>
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/yashnick-ravindrarajah"
              className="contact-card fade-in"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/Images/linkedin.png" className="contact-icon-img" alt="linkedin" />
              <div>
                <div className="contact-label">LinkedIn</div>
                <div className="contact-value">View Profile</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>&copy; 2025 Yashnick Ravindrarajah. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
