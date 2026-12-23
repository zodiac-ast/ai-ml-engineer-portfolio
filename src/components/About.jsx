
function About() {
  const skills = [
    "Python",
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Scikit-learn",
    "Machine Learning",
    "Streamlit",
    "Git & GitHub",
  ];

  return (
    <section className="about" id="about">
      <div className="section-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
        <p>
          Passionate about mathematics, programming,
          and building intelligent solutions.
        </p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>My journey into Artificial Intelligence</h3>

          <p>
            I'm an aspiring Machine Learning Engineer
            who enjoys transforming ideas and data into
            practical applications.
          </p>

          <p>
            My learning journey has taken me through
            Python programming, data analysis,
            machine learning, and model deployment.
            I enjoy learning by building real-world
            projects and solving problems.
          </p>

          <p>
            I'm currently expanding my knowledge of
            Artificial Intelligence and Deep Learning.
          </p>
        </div>

        <div className="skills-card">
          <h3>Technical Skills</h3>

          <div className="skills-list">
            {skills.map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
