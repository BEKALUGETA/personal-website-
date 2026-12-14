import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "Simple Calculator",
      description: "A calculator for performing basic mathematical operations.",
      technologies: "HTML, CSS, JavaScript",
      demo: "https://bekalugeta.github.io/Calculator",
      github: "",
    },
    {
      title: "Calendar & Event Planner",
      description:
        "An interactive calendar for viewing dates and managing daily events.",
      technologies: "HTML, CSS, JavaScript",
      demo: "",
      github: "",
    },
    {
      title: "Weather App",
      description:
        "A weather application displaying current weather, temperature, humidity, and wind speed.",
      technologies: "HTML, CSS, JavaScript, Weather API",
      demo: "https://bekaluweatherapp.netlify.app",
      github: "",
    },
    {
      title: "Snake Game",
      description:
        "A classic snake game where players collect food, avoid collisions, and increase their score.",
      technologies: "HTML, CSS, JavaScript",
      demo: "https://bekalugeta.github.io/game",
      github: "",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>
        My <span>Projects</span>
      </h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <h4>{project.technologies}</h4>

            <div className="project-buttons">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="demo-btn"
                >
                  Live Demo
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-btn"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
