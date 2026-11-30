import { useEffect } from "react";
import { useThemeStore } from "./store/themeStore";
import ThemeLabel from "./components/ThemeLabel";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";
function App() {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "Dark");
  }, [theme]);
  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="max-w-sm rounded-xl border border-slate-200 bg-white p-4 transition-colors dark:border-slate-800 dark:bg-slate-900">
        <ThemeLabel />
        <p className="text-slate-500 dark:text-slate-400">
          this text is the secondary color
        </p>
        <ThemeToggle />
      </div>
    </div>
  );
}

export default App;
