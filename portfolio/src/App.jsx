import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

import { ru } from "./locales/ru";
import { en } from "./locales/en";

import "./index.css";

function App() {

  const [dark, setDark] = useState(true);

  const [lang, setLang] = useState("ru");

  const t = lang === "ru" ? ru : en;

  return (
  <div className={dark ? "app dark" : "app light"}>

      <Header
        dark={dark}
        setDark={setDark}
        lang={lang}
        setLang={setLang}
        t={t}
      />

      <Hero t={t} />

      <Skills t={t} />

      <Projects t={t} />

      <Contact t={t} />

    </div>
  );
}

export default App;