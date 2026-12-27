import { createContext, useContext, useState, useEffect, useCallback } from "react";

const UIContext = createContext(null);

export const UIProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState("sweets");

  // Theme state: 'light' | 'dark' — initialized lazily from localStorage /
  // system preference to avoid setState inside an effect
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem("sweet-shop-theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  // Apply the `dark` class on <html> and persist choice whenever theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("sweet-shop-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  return (
    <UIContext.Provider value={{ activeTab, setActiveTab, theme, toggleTheme }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
