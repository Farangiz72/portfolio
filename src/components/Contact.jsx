import {
  FaEnvelope,
  FaTelegram,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="contact"
    >
      <h2>Контакты</h2>

      <div className="contact-grid">

        <div className="contact-card">
          <FaEnvelope />

          <div>
            <h4>Email</h4>
            <p>samariddinovafarangiz7@gmail.com</p>
          </div>
        </div>

        <div className="contact-card">
          <FaTelegram />

          <div>
            <h4>Telegram</h4>
            <p>@sgizaa</p>
          </div>
        </div>

        <div className="contact-card">
          <FaGithub />

          <div>
            <h4>GitHub</h4>
            <p>github.com/Farangiz72</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;