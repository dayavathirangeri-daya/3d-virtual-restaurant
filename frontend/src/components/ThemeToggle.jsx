import { useState } from "react";

const ThemeToggle = () => {
  const [dark, setDark] = useState(true);

  const toggleTheme = () => {
    setDark(!dark);

    if (dark) {
      document.body.classList.add("bg-white");
      document.body.classList.remove("bg-black");
    } else {
      document.body.classList.add("bg-black");
      document.body.classList.remove("bg-white");
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-5 right-5 z-50 px-4 py-2 rounded-full bg-cyan-500 text-white font-bold"
    >
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
};

export default ThemeToggle;