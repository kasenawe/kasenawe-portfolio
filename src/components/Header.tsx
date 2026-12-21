import type { Copy, Language } from "../types/portfolio";

type Props = {
  nav: Copy["nav"];
  language: Language;
  setLanguage: (language: Language) => void;
};

export function Header({ nav, language, setLanguage }: Props) {
  return (
    <header className="site-header">
      <a className="brand" href="#top">
        MQ
      </a>

      <nav className="site-nav" aria-label={language === "es" ? "Navegación principal" : "Main navigation"}>
        <a href="#about">{nav.about}</a>
        <a href="#infrastructure">{nav.infrastructure}</a>
        <a href="#skills">{nav.skills}</a>
        <a href="#ai">{language === "es" ? "IA aplicada" : "Applied AI"}</a>
        <a href="#projects">{nav.projects}</a>
        <a href="#contact">{nav.contact}</a>
      </nav>

      <div
        className="language-switch"
        role="group"
        aria-label={language === "es" ? "Cambiar idioma" : "Language switcher"}
      >
        <button
          type="button"
          className={language === "es" ? "active" : ""}
          aria-pressed={language === "es"}
          onClick={() => setLanguage("es")}
        >
          ES
        </button>
        <button
          type="button"
          className={language === "en" ? "active" : ""}
          aria-pressed={language === "en"}
          onClick={() => setLanguage("en")}
        >
          EN
        </button>
      </div>
    </header>
  );
}
