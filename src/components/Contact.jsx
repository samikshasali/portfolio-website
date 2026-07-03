import "../styles/Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Connect 👋</h3>

          <p>
            I'm always open to discussing internships, full-time opportunities,
            freelance projects, or collaborations.
          </p>

          <div className="info">
            <FaEnvelope className="icon" />
            <span>samikshasali27@gmail.com</span>
          </div>

          <div className="info">
            <FaPhone className="icon" />
            <span>+91 98765 43210</span>
          </div>

          <div className="info">
            <FaMapMarkerAlt className="icon" />
            <span>Kolhapur, Maharashtra, India</span>
          </div>

          <div className="social-icons">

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

          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;