import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import FeaturedProjects from "./FeaturedProjects";
import type { Project } from "../../types";

const makeProject = (slug: string, featured: boolean): Project => ({
    slug,
    title: slug,
    summary: "",
    tags: [],
    status: "complete",
    featured,
});

const renderFeatured = (projects: Project[], limit?: number) =>
    render(<MemoryRouter><FeaturedProjects projects={projects} limit={limit} /></MemoryRouter>);

describe("FeaturedProjects", () => {
    it("shows only featured projects, up to the limit", () => {
        renderFeatured([
            makeProject("a", true),
            makeProject("b", false),
            makeProject("c", true),
            makeProject("d", true),
        ], 2);
        const titles = screen.getAllByRole("heading").map(heading => heading.textContent);
        expect(titles).toEqual(["a", "c"]);
    });

    it("renders nothing when no projects are featured", () => {
        const { container } = renderFeatured([makeProject("a", false)]);
        expect(container).toBeEmptyDOMElement();
    });
});
