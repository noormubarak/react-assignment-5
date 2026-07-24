import { useState } from "react";
import "./Card.css";

function ThemeSwitcher() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "theme dark" : "theme light"}>
      <h2>Theme Switcher</h2>

      <p>
        Current Theme: <strong>{dark ? "Dark Mode" : "Light Mode"}</strong>
      </p>

      <button onClick={() => setDark(!dark)}>
        Switch to {dark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

export default ThemeSwitcher;