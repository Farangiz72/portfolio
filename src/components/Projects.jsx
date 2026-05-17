function Projects() {
  return (
    <section
      id="projects"
      className="projects"
    >
      <div className="title-row">
        <h2>Проекты</h2>

        <a href="#">
          Посмотреть все проекты →
        </a>
      </div>

      <div className="project-grid">

        <a
          href="https://farangiz72.github.io/Fashion/"
          target="_blank"
          rel="noreferrer"
          className="project-card"
        >

      <img
        src={`${import.meta.env.BASE_URL}project1.jpg`}
        alt=""
      />

          <div className="project-info">

            <h3>Интернет магазин</h3>

          </div>

        </a>

        <a
          href="https://farangiz72.github.io/porsche1/"
          target="_blank"
          rel="noreferrer"
          className="project-card"
        >

        <img
          src={`${import.meta.env.BASE_URL}project3.jpg`}
          alt=""
        />

          <div className="project-info">

            <h3>Porsche car</h3>

          </div>

        </a>

        <a
          href="https://farangiz72.github.io/Clock/"
          target="_blank"
          rel="noreferrer"
          className="project-card"
        >

        <img
          src={`${import.meta.env.BASE_URL}project2.jpg`}
          alt=""
        />

          <div className="project-info">

            <h3>Часы</h3>




          </div>

        </a>

        <a
          href="https://farangiz72.github.io/parfum1/"
          target="_blank"
          rel="noreferrer"
          className="project-card"
        >

        <img
          src={`${import.meta.env.BASE_URL}project4.jpg`}
          alt=""
        />

          <div className="project-info">

            <h3>Парфюм</h3>

          </div>

        </a>

        <a
          href="https://farangiz72.github.io/Clothing/"
          target="_blank"
          rel="noreferrer"
          className="project-card"
        >

        <img
          src={`${import.meta.env.BASE_URL}project5.jpg`}
          alt=""
        />

          <div className="project-info">

            <h3>Одежда</h3>




          </div>

        </a>

        <a
          href="https://farangiz72.github.io/News-App/"
          target="_blank"
          rel="noreferrer"
          className="project-card"
        >

        <img
          src={`${import.meta.env.BASE_URL}project6.jpg`}
          alt=""
        />

          <div className="project-info">

            <h3>Новости</h3>




          </div>

        </a>

      </div>
    </section>
  );
}

export default Projects;