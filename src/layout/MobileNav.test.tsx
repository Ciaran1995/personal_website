import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import MobileNav from "./MobileNav";

const items = [
    { label: "Home", path: "/", showInNav: true },
    { label: "About", path: "/about", showInNav: true },
];

const renderMobileNav = () =>
    render(
        <MemoryRouter>
            <MobileNav items={items} />
        </MemoryRouter>
    );

describe("MobileNav", () => {
    it("opens and closes the menu from the toggle button", async () => {
        renderMobileNav();
        const toggle = screen.getByRole("button", { name: "Open menu" });
        expect(toggle).toHaveAttribute("aria-expanded", "false");
        expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();

        await userEvent.click(toggle);
        expect(toggle).toHaveAttribute("aria-expanded", "true");
        expect(screen.getByRole("navigation", { name: "Mobile" })).toBeInTheDocument();

        await userEvent.click(screen.getByRole("button", { name: "Close menu" }));
        expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
    });

    it("closes after a link is chosen", async () => {
        renderMobileNav();
        await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
        await userEvent.click(screen.getByRole("link", { name: "About" }));
        expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
    });

    it("closes on Escape", async () => {
        renderMobileNav();
        await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
        await userEvent.keyboard("{Escape}");
        expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
    });
});
