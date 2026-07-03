import "../styles/Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiPython,
} from "react-icons/si";




const skills = [
  {
    name: "HTML5",
    level: "95%",
    color: "#E34F26",
    icon: <FaHtml5 />,
  },
{
    name: "CSS3",
    level: "90%",
    color: "#1572B6",
    icon: <FaCss3Alt />,
  },
  {
    name: "JavaScript",
    level: "90%",
    color: "#F7DF1E",
    icon: <SiJavascript />,
  },
 {
    name: "React",
    level: "90%",
    color: "#61DAFB",
    icon: <FaReact />,
  },
  {
    name: "Node.js",
    level: "80%",
    color: "#3C873A",
    icon: <FaNodeJs />,
  },
  {
    name: "Express.js",
    level: "80%",
    color: "#444",
    icon: <SiExpress />,
  },
  {
    name: "MongoDB",
    level: "80%",
    color: "#47A248",
    icon: <SiMongodb />,
   },
  {
    name: "Python",
    level: "90%",
    color: "#3776AB",
    icon: <SiPython />,
   },
   {
    name: "Java",
    level: "85%",
    color: "#F89820",
    icon: <FaJava />,
   },
   {
    name: "Git & GitHub",
    level: "85%",
    color: "#F1502F",
    icon: <FaGitAlt />,
   },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2>Technical Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-header">
              <span className="skill-icon">{skill.icon}</span>

              <div>
                <h3>{skill.name}</h3>
                <p>{skill.level}</p>
              </div>
            </div>

            <div className="progress">
              <div
                className="progress-bar"
                style={{
                  width: skill.level,
                  background: skill.color,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;