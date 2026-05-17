function Hero({ t }) {
  return (
    <section className="hero">

      <div className="hero-left">

      <img
        src={`${import.meta.env.BASE_URL}myphoto.jpg`}
        alt=""
        className="hero-img"
      />

      </div>

      <div className="hero-center">

        <h3>{t.hello}</h3>

        <h1>Махмаёкубова Фарангиз</h1>

        <h2>
          {t.profession}
        </h2>

        <p>
          {t.description}
        </p>

        <div className="hero-buttons">

        </div>

      </div>

      <div className="hero-right">

        <div className="code-box">

    {`const developer = {

    name: "Махмаёкубова Фарангиз",

    role: "Frontend Developer",

    skills: ["React", "JavaScript",
    "HTML", "CSS"]

    };`}

        </div>

      </div>

    </section>
  );
}

export default Hero;