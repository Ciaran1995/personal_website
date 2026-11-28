import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

// Keep in sync with the inline script in index.html.
export const THEME_STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

const getStoredTheme = (): Theme | null => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
};

const getSystemTheme = (): Theme =>
    window.matchMedia(DARK_QUERY).matches ? "dark" : "light";

const useTheme = () => {
    const [theme, setTheme] = useState<Theme>(() => getStoredTheme() ?? getSystemTheme());

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    // Follow system changes until the user makes an explicit choice.
    useEffect(() => {
        const media = window.matchMedia(DARK_QUERY);
        const onChange = (event: MediaQueryListEvent) => {
            if (!getStoredTheme()) setTheme(event.matches ? "dark" : "light");
        };
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme(current => {
            const next = current === "dark" ? "light" : "dark";
            localStorage.setItem(THEME_STORAGE_KEY, next);
            return next;
        });
    }, []);

    return { theme, toggleTheme };
};

export default useTheme;
