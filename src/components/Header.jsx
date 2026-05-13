import {
  FaCode,
  FaMoon,
  FaSun,
} from "react-icons/fa";

function Header({
  dark,
  setDark,
  lang,
  setLang,
  t,
}) {
  return (
    <header className="header">

      <div className="logo">
        <FaCode />
        <span>Makhmayoqubova Farangiz</span>
      </div>

      <nav>
        <a href="#">
          {t.home}
        </a>

        <a href="#skills">
          {t.skills}
        </a>

        <a href="#projects">
          {t.projects}
        </a>

        <a href="#contact">
          {t.contacts}
        </a>
      </nav>

      <div className="header-right">

        <button
          className="theme-btn"
          onClick={() => setDark(!dark)}
        >
          {dark ? <FaSun /> : <FaMoon />}
        </button>

        <select
          value={lang}
          onChange={(e) =>
            setLang(e.target.value)
          }
          className="lang-select"
        >
          <option value="ru">
            RU
          </option>

          <option value="en">
            EN
          </option>

        </select>

      </div>

    </header>
  );
}

export default Header;