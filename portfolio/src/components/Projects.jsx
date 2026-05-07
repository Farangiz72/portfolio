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

        <div className="project-card">

          <img
            src="/project1.jpg"
            alt=""
          />

          <div className="project-info">

            <h3>Интернет магазин</h3>

            <span>
              React + API
            </span>

            <p>
              Интернет-магазин с корзиной,
              фильтрацией и оплатой.
              Интеграция с внешним API.
            </p>



          </div>

        </div>

        <div className="project-card">

          <img
            src="/project3.jpg"
            alt=""
          />

          <div className="project-info">

            <h3>Интернет магазин</h3>

            <span>
              JavaScript + HTML + CSS
            </span>

            <p>
              Интернет магазин. 
              Продажа компьютеров различной конфигурации с удобным поиском и фильтрацией по параметрам. 
            </p>



          </div>

        </div>

        <div className="project-card">

          <img
            src="/project2.jpg"
            alt=""
          />

          <div className="project-info">

            <h3>Интернет магазин</h3>

            <span>
              HTML+CSS
            </span>

            <p>
              Интернет магазин машин. Продажа новых автомобилей различных марок с удобным каталогом и фильтрацией по производителям. 
            </p>



          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;