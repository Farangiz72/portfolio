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

    <a
      href="mailto:samariddinovafarangiz7@gmail.com"
      className="contact-card"
    >
      <FaEnvelope />

      <div>
        <h4>Email</h4>
        <p>samariddinovafarangiz7@gmail.com</p>
      </div>
    </a>

    <a
      href="https://t.me/sgizaa"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <FaTelegram />

      <div>
        <h4>Telegram</h4>
        <p>@sgizaa</p>
      </div>
    </a>

    <a
      href="https://github.com/Farangiz72"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <FaGithub />

      <div>
        <h4>GitHub</h4>
        <p>github.com/Farangiz72</p>
      </div>
    </a>

  </div>
</section>
  );
}

export default Contact;