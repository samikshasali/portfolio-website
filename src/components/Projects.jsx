import "../styles/Projects.css";
import dreamnest from "../assets/dream_nest.png";
import travel from "../assets/travel_management.jpg";
import climate from "../assets/climate_scope.png";

function Projects() {

  const projects = [
    {
      image: dreamnest,
      title: "Dream Nest - Home Rental Website",
      description:
        "A full-stack Home Rental Website built using the MERN Stack with authentication, property listings, and booking functionality.",
      tech: "React • Node.js • Express • MongoDB",
      github: "https://github.com/samikshasali/Home-rental-website",
      demo: "#"
    },

    {
      image: travel,
      title: "Travel Recommendation System",
      description:
        "An AI-powered travel recommendation system that suggests destinations based on user preferences.",
      tech: "Python • Machine Learning • Streamlit",
      github: "https://github.com/yourusername/travel-system",
      demo: "#"
    },


    {
      image: climate,
      title: "Climate Scope",
      description:
        "A comprehensive climate impact assessment tool for evaluating environmental effects.",
      tech: "Python • Data Analysis • GIS",
      github: "https://github.com/samikshasali/ClimateScope_samiksha.git",
      demo: "#"
    }
  ];

  return (
    <section className="projects" id="projects">

      <h2>My Projects</h2>

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
              />

            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <h4>{project.tech}</h4>

              <div className="project-buttons">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;