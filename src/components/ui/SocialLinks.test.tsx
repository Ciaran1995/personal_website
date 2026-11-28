import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import SocialLinks from "./SocialLinks";
import type { SocialLink } from "../../types";

const links: SocialLink[] = [
    { label: "LinkedIn", imagehref: "linkedin.png", link: "https://linkedin.example", display: true },
    { label: "GitHub", imagehref: "github.png", link: "", display: true },
    { label: "YouTube", imagehref: "youtube.png", link: "https://youtube.example", display: false },
];

describe("SocialLinks", () => {
    it("only shows links that are displayed and have a URL", () => {
        render(<SocialLinks links={links} />);
        const rendered = screen.getAllByRole("link");
        expect(rendered).toHaveLength(1);
        expect(rendered[0]).toHaveAccessibleName("LinkedIn");
        expect(rendered[0]).toHaveAttribute("href", "https://linkedin.example");
    });

    it("shows visible labels in the full variant", () => {
        render(<SocialLinks links={links} variant="full" />);
        expect(screen.getByText("LinkedIn")).toBeVisible();
    });

    it("renders nothing when no links are available", () => {
        const { container } = render(<SocialLinks links={[links[1], links[2]]} />);
        expect(container).toBeEmptyDOMElement();
    });
});
