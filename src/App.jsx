import "./App.css";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import profile from "./assets/profile.jpg";
function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#" className="logo">
          Tigist Fentahun<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="https://github.com/zodiac-ast"
          target="_blank"
          rel="noreferrer"
          className="nav-button"
        >
          GitHub ↗
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              MACHINE LEARNING ENGINEER IN PROGRESS
            </p>

            <h1>
              Building intelligent
              <br />
              solutions with <span>AI.</span>
            </h1>

            <p className="hero-description">
              Hello! I'm an aspiring Machine Learning Engineer
              passionate about Python, mathematics, and building
              practical AI applications.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore my work ↗
              </a>

              <a
                href="https://github.com/zodiac-ast"
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                GitHub profile
              </a>
            </div>

            <div className="hero-footer">
              <span>PYTHON</span>
              <span>MACHINE LEARNING</span>
              <span>ARTIFICIAL INTELLIGENCE</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual">
              <div className="profile-container">
                <img
                  src={profile}
                  alt="Profile photo"
                  className="profile-image"
                />

                <div className="profile-caption">
                  <h3>Tigist Fentahun</h3>
                  <p>Aspiring AI/ML Engineer | Machine Learning & Data Science</p>
                </div>
              </div>
          

              <div className="brain-icon">⌘</div>

              <h3>Learning. Building. Improving.</h3>

              <p>
                Turning data into meaningful insights
                and intelligent applications.
              </p>

              <div className="visual-line"></div>

              <div className="visual-bottom">
                <span>PORTFOLIO 2026</span>
                <span>01 / 04</span>
              </div>
            </div>
          </div>
        </section>

        <About />
        <Projects />
        <Contact />

      </main>
      <footer className="footer">
  <p>
    © {new Date().getFullYear()} ML Portfolio.
    Built with React.
  </p>

  <a
    href="https://github.com/zodiac-ast"
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>
</footer>
    </div>
  );
}

export default App;
