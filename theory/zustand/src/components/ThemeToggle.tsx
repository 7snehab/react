import { useThemeStore } from "../store/themeStore";

export default function ThemeToggle() {
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  return (
    <button
      onClick={toggleTheme}
      className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 dark:bg-indigo-400 dark:text-slate-950 dark:hover:bg-indigo-300"
    >
      Toggle theme
    </button>
  );
}
