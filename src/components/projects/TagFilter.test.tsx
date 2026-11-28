import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TagFilter from "./TagFilter";

describe("TagFilter", () => {
    it("marks the selected chip and reports clicks", async () => {
        const onChange = vi.fn();
        render(<TagFilter tags={["Python", "React"]} selected="Python" onChange={onChange} />);

        expect(screen.getByRole("button", { name: "Python" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");

        await userEvent.click(screen.getByRole("button", { name: "React" }));
        expect(onChange).toHaveBeenLastCalledWith("React");

        await userEvent.click(screen.getByRole("button", { name: "All" }));
        expect(onChange).toHaveBeenLastCalledWith(null);
    });
});
