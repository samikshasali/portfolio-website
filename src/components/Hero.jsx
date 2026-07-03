import "../styles/Hero.css";
import hero from "../assets/hero.JPG";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <h3>👋 Hello, I'm</h3>

        <h1>Samiksha Sali</h1>

        <h2>
          Full Stack Developer <span>|</span> AI Enthusiast <span>|</span> Frontend Developer
        </h2>
        <h2>Available for Full-Time Opportunities</h2>
        <p>
          Passionate Computer Science Engineer specializing in Full Stack
          Development, Artificial Intelligence, and Machine Learning.
          I enjoy building modern, scalable, and user-friendly web
          applications that solve real-world problems.
        </p>

        <div className="hero-buttons">

            <div className="hero-buttons">

                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn primary-btn"
                >
                    👀 View Resume
                </a>

                <a
                    href="/resume.pdf"
                    download="Samiksha_Sali_Resume.pdf"
                    className="btn secondary-btn"
                >
                ⬇ Download Resume
                </a>

            </div>

            <a
                href="#contact"
                className="btn secondary-btn"
            >
                📩 Contact Me
            </a>

        </div>

        <div className="hero-social">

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

          <a
            href="mailto:samikshasali27@gmail.com"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="hero-image">

        <img
          src={hero}
          alt="Samiksha Sali"
        />

      </div>

    </section>
  );
}

export default Hero;