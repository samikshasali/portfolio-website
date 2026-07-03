import "../styles/Experience.css";

const experiences = [
  {
    role: "Agentic AI Intern",
    company: "Innomatics Research Labs, Bengaluru",
    duration: "Feb 2026 - May 2026",
    description:
      "Worked on AI-powered applications using Large Language Models, prompt engineering, React, and API integration."
  },

  {
    role: "Frontend Development Intern",
    company: "Ultimez Technology, Hubli",
    duration: "Jul 2025 - Aug 2025",
    description:
      "Designed responsive web interfaces using HTML, CSS, JavaScript and React while improving UI/UX."
  },

  {
    role: "Power BI Trainee",
    company: "Infosys Springboard",
    duration: "Jul 2025 - Oct 2025",
    description:
      "Built interactive dashboards and visualized business insights using Power BI and Excel."
  }
];

function Experience() {
  return (
    <section className="experience" id="experience">

      <h2>Experience</h2>

      <div className="timeline">

        {experiences.map((exp, index) => (

          <div className="timeline-card" key={index}>

            <span className="year">{exp.duration}</span>

            <h3>{exp.role}</h3>

            <h4>{exp.company}</h4>

            <p>{exp.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Experience;