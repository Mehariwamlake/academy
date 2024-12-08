
import { LANGUAGE_VERSIONS } from "../_components/const";

import { useState } from "react";

const languages = Object.entries(LANGUAGE_VERSIONS);
const ACTIVE_COLOR = "blue.400";
interface LanguageSelectorProps {
    language: string;
    onselect: (lang: string) => void;
}

const LanguageSelector = ({ language, onselect }: LanguageSelectorProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen((prev) => !prev);
    const handleSelect = (lang: string) => {
        onselect(lang);
        setIsMenuOpen(false);
    };

    return (
        <div style={{ marginLeft: "8px", marginBottom: "16px" }}>
      <label style={{ marginBottom: "8px", display: "block", fontSize: "16px" }}>
        Language:
      </label>
      <div style={{ position: "relative" }}>
        <button
          onClick={toggleMenu}
          style={{
            padding: "8px 12px",
            backgroundColor: "#1A202C",
            color: "#FFF",
            border: "1px solid #4A5568",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {language}
        </button>
        {isMenuOpen && (
          <ul
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              backgroundColor: "#110c1b",
              padding: "8px 0",
              margin: 0,
              listStyle: "none",
              border: "1px solid #4A5568",
              borderRadius: "4px",
              zIndex: 1000,
            }}
          >
            {languages.map(([lang, version]) => (
              <li
                key={lang}
                onClick={() => handleSelect(lang)}
                style={{
                  padding: "8px 12px",
                  backgroundColor: lang === language ? "#2D3748" : "transparent",
                  color: lang === language ? ACTIVE_COLOR : "#FFF",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
                onMouseOver={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = "#2D3748";
                  (e.target as HTMLElement).style.color = ACTIVE_COLOR;
                }}
                onMouseOut={(e) => {
                  (e.target as HTMLElement).style.backgroundColor =
                    lang === language ? "#2D3748" : "transparent";
                  (e.target as HTMLElement).style.color =
                    lang === language ? ACTIVE_COLOR : "#FFF";
                }}
              >
                <span>{lang}</span>
                <span style={{ fontSize: "12px", color: "#A0AEC0" }}>
                  ({version})
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};


export default LanguageSelector;