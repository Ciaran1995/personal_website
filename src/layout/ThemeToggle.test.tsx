import { act } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeToggle from "./ThemeToggle";
import { setSystemPrefersDark } from "../test/setup";

const currentTheme = () => document.documentElement.dataset.theme;

describe("ThemeToggle", () => {
    it("follows the system preference when no choice is stored", () => {
        setSystemPrefersDark(true);
        render(<ThemeToggle />);
        expect(currentTheme()).toBe("dark");
    });

    it("prefers a stored choice over the system preference", () => {
        setSystemPrefersDark(true);
        localStorage.setItem("theme", "light");
        render(<ThemeToggle />);
        expect(currentTheme()).toBe("light");
    });

    it("toggles the theme and remembers the choice", async () => {
        render(<ThemeToggle />);
        expect(currentTheme()).toBe("light");

        await userEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));

        expect(currentTheme()).toBe("dark");
        expect(localStorage.getItem("theme")).toBe("dark");
        expect(screen.getByRole("button", { name: "Switch to light theme" })).toBeInTheDocument();
    });

    it("tracks system changes until the user picks a theme", async () => {
        render(<ThemeToggle />);
        act(() => setSystemPrefersDark(true));
        expect(currentTheme()).toBe("dark");

        await userEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
        act(() => setSystemPrefersDark(true));
        expect(currentTheme()).toBe("light");
    });
});
