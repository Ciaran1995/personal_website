import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CvAssistantLauncher from "./CvAssistantLauncher";

describe("CvAssistantLauncher", () => {
    it("opens the chat on demand and returns focus to the launcher when closed", async () => {
        render(<CvAssistantLauncher client={{ ask: vi.fn() }} />);
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

        await userEvent.click(screen.getByRole("button", { name: "Ask about my CV" }));
        expect(await screen.findByRole("dialog", { name: "Ask about my CV" })).toBeInTheDocument();

        await userEvent.click(screen.getByRole("button", { name: "Close chat" }));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Ask about my CV" })).toHaveFocus();
    });
});
