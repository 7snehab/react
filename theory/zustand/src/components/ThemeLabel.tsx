import { useThemeStore } from "../store/themeStore";

export default function ThemeLabel() {
  const theme = useThemeStore((s) => s.theme);

  return <p className="font-medium">current theme:{theme}</p>;
}
