
function Projects() {
  const projects = [
    {
      number: "01",
      title: "Email Spam Classifier",
      category: "MACHINE LEARNING · NLP",
      description:
        "A machine learning application that classifies messages as spam or legitimate using TF-IDF and Logistic Regression.",
      technologies: [
        "Python",
        "Scikit-learn",
        "Pandas",
        "Streamlit",
      ],
      result: "97.76% Accuracy",
      github:
        "https://github.com/zodiac-ast/email-spam-classifier",
      demo:
        "https://email-spam-classifier-sdpp6ufi8ofctyhavu6b2o.streamlit.app/",
    },
    {
      number: "02",
      title: "Student Performance Dashboard",
      category: "DATA ANALYSIS · VISUALIZATION",
      description:
        "An interactive dashboard that explores student performance, study hours, attendance, and exam scores.",
      technologies: [
        "Python",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Streamlit",
      ],
      result: "Interactive Dashboard",
      github: "",
      demo:
        "https://zodiac-ast-student-performance-dashboard-app-2oaqjd.streamlit.app/",
    },
    {
      number: "03",
      title: "Student Exam Score Prediction",
      category: "MACHINE LEARNING · REGRESSION",
      description:
        "A regression project that uses student data and a Random Forest model to predict mathematics exam scores.",
      technologies: [
        "Python",
        "Pandas",
        "Scikit-learn",
        "Random Forest",
        "Streamlit",
      ],
      result: "Regression Model",
      github:
        "https://github.com/zodiac-ast/student-exam-score-prediction",
      demo: "",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <p className="section-label">MY WORK</p>
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p>
          Practical projects where I apply machine learning
          and data science concepts to solve problems.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>
              <span className="project-category">
                {project.category}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <p className="project-result">
              <span>Key highlight:</span> {project.result}
            </p>

            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="demo-link"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
