import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">

      <h2>About Me</h2>

      <div className="about-container">

        <div className="about-left">

          <h3>Who am I?</h3>

          <p>
            I am a Computer Science Engineering graduate passionate about
            Full Stack Development, Artificial Intelligence, and Machine Learning.
            I enjoy creating responsive web applications and solving
            real-world problems through technology.
          </p>

          <p>
            I have experience working with React, Node.js, Express.js,
            MongoDB, Python, Java, and MySQL.
          </p>

        </div>

        <div className="about-right">

          <div className="info-card">
            <h4>👤Name</h4>
            <p>Samiksha Sali</p>
          </div>

          <div className="info-card">
            <h4>📧Email</h4>
            <p>samikshasali27@gmail.com</p>
          </div>

          <div className="info-card">
            <h4>📍Location</h4>
            <p>Kolhapur,Maharashtra, India</p>
          </div>

          <div className="info-card">
            <h4>Degree</h4>
            <p>B.E. Computer Science Engineering</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;