import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <h2>
          About <span>Me</span>
        </h2>

        <h3>Front-End Developer</h3>

        <p>
          My name is Bekalu Geta. I am a Software Engineering student at
          Injibara University. I am passionate about creating modern and
          responsive websites using React, JavaScript, HTML and CSS. I also have
          knowledge of Java, Spring Boot and PostgreSQL. I enjoy learning new
          technologies and building real-world projects.
        </p>

        <a href="#contact" className="about-btn">
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default About;
