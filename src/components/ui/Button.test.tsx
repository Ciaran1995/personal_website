import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LinkButton } from "./Button";

describe("LinkButton", () => {
    it("uses client-side routing for internal links", () => {
        render(<MemoryRouter><LinkButton to="/cv">View CV</LinkButton></MemoryRouter>);
        const link = screen.getByRole("link", { name: "View CV" });
        expect(link).toHaveAttribute("href", "/cv");
        expect(link).not.toHaveAttribute("target");
    });

    it("opens external links in a new tab", () => {
        render(<LinkButton href="https://example.com">Repo</LinkButton>);
        const link = screen.getByRole("link", { name: /Repo/ });
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("downloads files in place when download is set", () => {
        render(<LinkButton href="/cv.pdf" download>Download CV</LinkButton>);
        const link = screen.getByRole("link", { name: "Download CV" });
        expect(link).toHaveAttribute("download");
        expect(link).not.toHaveAttribute("target");
    });
});
