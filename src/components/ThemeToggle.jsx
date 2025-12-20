export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      className="px-4 py-2 rounded-xl bg-white text-black dark:bg-gray-800 dark:text-white ml-auto"
      onClick={toggleTheme}
    >
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
}
