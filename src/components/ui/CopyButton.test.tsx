import { describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CopyButton from "./CopyButton";

describe("CopyButton", () => {
    it("copies the text and briefly confirms", async () => {
        const user = userEvent.setup();
        render(<CopyButton text="me@example.com" label="Copy email" />);

        await user.click(screen.getByRole("button", { name: "Copy email" }));

        expect(await navigator.clipboard.readText()).toBe("me@example.com");
        expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument();
    });

    it("reports failure and resets to the original label", async () => {
        vi.useFakeTimers({ shouldAdvanceTime: true });
        const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        const writeText = vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("blocked"));
        render(<CopyButton text="me@example.com" label="Copy email" />);

        await user.click(screen.getByRole("button", { name: "Copy email" }));
        expect(await screen.findByRole("button", { name: "Couldn't copy" })).toBeInTheDocument();

        act(() => vi.advanceTimersByTime(2000));
        expect(screen.getByRole("button", { name: "Copy email" })).toBeInTheDocument();
        vi.useRealTimers();
        writeText.mockRestore();
    });
});
