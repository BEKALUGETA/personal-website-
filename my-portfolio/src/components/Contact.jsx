import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>
        Contact <span>Me</span>
      </h2>

      <p className="contact-description">
        I am open to freelance work, full-time opportunities, or collaborative
        software engineering projects
      </p>

      <div className="contact-container">
        <form
          className="contact-form"
          action="https://formsubmit.co/bekalugeta1@gmail.com"
          method="POST"
        >
          <input type="hidden" name="_subject" value="New Portfolio Message!" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />

          <input type="text" name="name" placeholder="Your Name" required />

          <input type="email" name="email" placeholder="Your Email" required />

          <input type="text" name="subject" placeholder="Subject" required />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Get In Touch</h3>

          <p>📧 Email: bekalugeta1@gmail.com</p>
          <p>📍 Location: Dangila, Ethiopia</p>

          <div className="social-links">
            <a
              href="https://github.com/BEKALUGETA"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
