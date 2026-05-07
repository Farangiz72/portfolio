import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
} from "react-icons/fa";

function Skills() {
  return (
    <section
      id="skills"
      className="skills"
    >
      <h2>Навыки</h2>

      <div className="skills-grid">

        <div className="skill-card">
          <FaHtml5 className="skill-icon" />

          <div>
            <h3>HTML</h3>

            <p>
              Структура и семантика
              веб-страниц
            </p>
          </div>
        </div>

        <div className="skill-card">
          <FaCss3Alt className="skill-icon" />

          <div>
            <h3>CSS</h3>

            <p>
              Стилизация и адаптивный
              дизайн
            </p>
          </div>
        </div>

        <div className="skill-card">
          <FaJs className="skill-icon" />

          <div>
            <h3>JavaScript</h3>

            <p>
              Интерактивность и логика
              приложений
            </p>
          </div>
        </div>

        <div className="skill-card">
          <FaReact className="skill-icon" />

          <div>
            <h3>React</h3>

            <p>
              Создание компонентов и
              веб-приложений
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;