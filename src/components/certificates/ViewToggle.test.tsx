import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ViewToggle from "./ViewToggle";

describe("ViewToggle", () => {
    it("marks the current view and reports changes", async () => {
        const onChange = vi.fn();
        render(
            <ViewToggle
                label="View"
                options={[{ value: "grid", label: "Grid" }, { value: "wall", label: "Wall" }]}
                value="grid"
                onChange={onChange}
            />
        );
        expect(screen.getByRole("button", { name: "Grid" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByRole("button", { name: "Wall" })).toHaveAttribute("aria-pressed", "false");

        await userEvent.click(screen.getByRole("button", { name: "Wall" }));
        expect(onChange).toHaveBeenCalledWith("wall");
    });
});
