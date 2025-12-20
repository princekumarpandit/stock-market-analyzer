import { useEffect, useState } from "react";

export default function useTheme() {
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    // Use the 'dark' class so Tailwind's dark: variants work correctly.
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
    console.log('Theme changed to:', theme);
  }, [theme]);

  const toggleTheme = () => {
    console.log('toggleTheme called');
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return { theme, toggleTheme };
}
