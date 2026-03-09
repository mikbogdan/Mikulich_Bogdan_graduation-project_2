import { Storage } from "../../services/storage";

const THEME_KEY = "theme";

export const themeStorage = new Storage(THEME_KEY);

export const getInitialTheme = (): "light" | "dark" => {
  const savedTheme = themeStorage.load() || "light";

  applyTheme(savedTheme as "light" | "dark");
  return savedTheme as "light" | "dark";
};

export const applyTheme = (newTheme: "light" | "dark") => {
  document.documentElement.setAttribute("data-theme", newTheme);
};
