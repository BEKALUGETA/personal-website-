import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>
          Hi, I'm <span>Bekalu Geta</span>
        </h1>

        <h2>Front-End Developer</h2>

        <p>
          I am a Software Engineering student at Injibara University. I enjoy
          building modern, responsive, and user-friendly web applications using
          React, JavaScript, HTML and CSS.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            View My Projects
          </a>

          <a
            href="/Bekalu-Geta-CV.pdf"
            download="Bekalu-Geta-CV.pdf"
            className="btn secondary-btn"
          >
            Download CV
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/profile.png" alt="Bekalu Geta Profile" />
      </div>
    </section>
  );
}

export default Hero;
