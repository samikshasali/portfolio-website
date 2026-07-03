import "../styles/Certificates.css";

import frontend from "../assets/certificates/Frontend.png";
import javascript from "../assets/certificates/Javascript.png";
import dbms1 from "../assets/certificates/dbms1.png";
import dbms2 from "../assets/certificates/dbms2.png";
import oop from "../assets/certificates/oop.png";
import devops from "../assets/certificates/devops.png";
import figma from "../assets/certificates/Figmaverse.png";

const certificates = [
  {
    image: frontend,
    title: "Frontend Web Development",
    organization: "Coursevita",
    year: "Sep 2024",
    pdf: "/certificates/Frontend Web Developement.pdf",
  },

  {
    image: javascript,
    title: "JavaScript Workshop",
    organization: "QWERTY.I/O",
    year: "2024",
    pdf: "/certificates/Javascript Certificate.pdf",
  },

  {
    image: dbms1,
    title: "Database Management System - Part 1",
    organization: "Infosys Springboard",
    year: "Dec 2024",
    pdf: "/certificates/Infosys-DBMS-1.pdf",
  },

  {
    image: dbms2,
    title: "Database Management System - Part 2",
    organization: "Infosys Springboard",
    year: "Dec 2024",
    pdf: "/certificates/Infosys-DBMS-2.pdf",
  },

  {
    image: oop,
    title: "Object-Oriented Analysis & Design",
    organization: "Infosys Springboard",
    year: "May 2025",
    pdf: "/certificates/Infosys-OOP.pdf",
  },

  {
    image: devops,
    title: "DevOps",
    organization: "Infosys Springboard",
    year: "2025",
    pdf: "/certificates/devops.pdf",
  },

  {
    image: figma,
    title: "FigmaVerse UI/UX",
    organization: "QWERTY.I/O",
    year: "2024",
    pdf: "/certificates/Figmaverse Certificate.pdf",
  },
];

function Certificates() {
  return (
    <section className="certificates" id="certificates">
      <h2>Certifications</h2>

      <div className="certificate-grid">
        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            <img
              src={certificate.image}
              alt={certificate.title}
              className="certificate-image"
            />

            <div className="certificate-content">
              <h3>{certificate.title}</h3>

              <h4>{certificate.organization}</h4>

              <p>{certificate.year}</p>

              <a
                href={certificate.pdf}
                target="_blank"
                rel="noreferrer"
                className="certificate-btn"
              >
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;