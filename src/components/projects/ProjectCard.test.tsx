import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ProjectCard from "./ProjectCard";
import type { Project } from "../../types";

const baseProject: Project = {
    slug: "demo",
    title: "Demo project",
    summary: "Summary",
    tags: ["Python"],
    status: "in-progress",
    featured: true,
};

describe("ProjectCard", () => {
    it("shows the status label and tags", () => {
        render(<ProjectCard project={baseProject} />);
        expect(screen.getByRole("heading", { name: "Demo project" })).toBeInTheDocument();
        expect(screen.getByText("In progress")).toBeInTheDocument();
        expect(screen.getByText("Python")).toBeInTheDocument();
    });

    it("only shows the links a project has", () => {
        const { rerender } = render(<ProjectCard project={baseProject} />);
        expect(screen.queryByRole("link")).not.toBeInTheDocument();

        rerender(<ProjectCard project={{ ...baseProject, repoUrl: "https://github.com/x/y" }} />);
        expect(screen.getByRole("link", { name: /Code/ })).toHaveAttribute("href", "https://github.com/x/y");
        expect(screen.queryByRole("link", { name: /Live demo/ })).not.toBeInTheDocument();
    });
});
