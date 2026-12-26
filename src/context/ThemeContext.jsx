import { createContext, useEffect, useState } from "react";

export const ThemeDataContext = createContext(null);

const getInitialTheme = () => {
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
};

const ThemeContext = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The in-memory theme remains usable if browser storage is unavailable.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeDataContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeDataContext.Provider>
  );
};

export default ThemeContext;
