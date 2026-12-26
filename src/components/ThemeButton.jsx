import { useContext } from "react";
import { ThemeDataContext } from "../context/ThemeContext";

const Button = () => {
  const { theme, toggleTheme } = useContext(ThemeDataContext);
  const isDark = theme === "dark";

  return (
    <button
      className={`ml-2 inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition active:scale-95 ${
        isDark
          ? "border-white/10 bg-white/[0.06] text-slate-200 hover:bg-white/10"
          : "border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-100"
      }`}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      onClick={toggleTheme}
    >
      <span aria-hidden="true">
        {isDark ? "☾" : "☀"}
      </span>
      <span className="hidden sm:inline">{isDark ? "Dark" : "Light"}</span>
    </button>
  );
};

export default Button;
