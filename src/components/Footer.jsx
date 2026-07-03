import "../styles/Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h2>Samiksha Sali</h2>

        <p>
          Full Stack Developer | AI Enthusiast | Computer Science Engineer
        </p>

        <div className="footer-icons">

          <a
            href="https://github.com/samikshasali"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/samiksha-sali-27102004s/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:samikshasali27@gmail.com">
            <FaEnvelope />
          </a>

        </div>

        <hr />

        <p className="copyright">
          © 2026 Samiksha Sali. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;