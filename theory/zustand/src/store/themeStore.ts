import { create } from "zustand";

// here state lives outside react in a store s each component subscribe to exactly the slice it needs with a selector
// No memo, no useMemo, no providers, no prop drilling. Zero boilerplate.

type Theme = "Light" | "Dark";

type ThemeState = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  theme: "Light",
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "Light" ? "Dark" : "Light" })),
  setTheme: (theme) => set({ theme }),
}));
