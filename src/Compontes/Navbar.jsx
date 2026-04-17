import React, { useState } from "react";


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");

  const changeLanguage = (lang) => {
    setSelectedLang(lang);
  };

  // TEXTS FOR ENGLISH & JAPANESE
  const text = {
    en: { home: "Home", bots: "Bots", about: "About" },
    ja: { home: "ホーム", bots: "ボット", about: "約" }
  };

  return (
    <nav className="nav-container">
      <div className="nav-content">

        {/* Logo */}
        <div className="nav-logo">BitBot</div>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li><a href="/">{text[selectedLang].home}</a></li>
          <li><a href="/bots">{text[selectedLang].bots}</a></li>
          <li><a href="/about">{text[selectedLang].about}</a></li>

          {/* Language Buttons */}
          <li className="lang-buttons">
            <span
              className={selectedLang === "en" ? "active-lang" : ""}
              onClick={() => changeLanguage("en")}
            >
              English
            </span>

            <span
              className={selectedLang === "ja" ? "active-lang" : ""}
              onClick={() => changeLanguage("ja")}
            >
              Japanese
            </span>
          </li>
        </ul>   

        {/* Mobile Menu Button */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="mobile-menu">
          <a href="/">{text[selectedLang].home}</a>
          <a href="/bots">{text[selectedLang].bots}</a>
          <a href="/about">{text[selectedLang].about}</a>

          <div className="lang-buttons-mobile">
            <span
              className={selectedLang === "en" ? "active-lang" : ""}
              onClick={() => changeLanguage("en")}
            >
              English
            </span>

            <span
              className={selectedLang === "ja" ? "active-lang" : ""}
              onClick={() => changeLanguage("ja")}
            >
              Japanese
            </span>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
