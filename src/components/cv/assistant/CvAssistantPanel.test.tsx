import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CvAssistantPanel from "./CvAssistantPanel";
import type { CvAssistantClient } from "../../../services/cvAssistant";

const renderPanel = (client: CvAssistantClient, onClose = vi.fn()) =>
    render(<CvAssistantPanel client={client} greeting="Hi there" onClose={onClose} />);

describe("CvAssistantPanel", () => {
    it("sends the question with prior history and shows the reply", async () => {
        const client = { ask: vi.fn().mockResolvedValue("Python and SQL") };
        renderPanel(client);

        await userEvent.type(screen.getByLabelText("Your question"), "What skills?");
        await userEvent.click(screen.getByRole("button", { name: "Send" }));

        expect(await screen.findByText("Python and SQL")).toBeInTheDocument();
        expect(screen.getByText("What skills?")).toBeInTheDocument();
        expect(client.ask).toHaveBeenCalledWith("What skills?", [{ role: "assistant", content: "Hi there" }]);
        expect(screen.getByLabelText("Your question")).toHaveValue("");
    });

    it("shows an error message when the client fails", async () => {
        renderPanel({ ask: vi.fn().mockRejectedValue(new Error("down")) });
        await userEvent.type(screen.getByLabelText("Your question"), "Hello{Enter}");
        expect(await screen.findByText(/something went wrong/)).toBeInTheDocument();
    });

    it("closes on Escape", async () => {
        const onClose = vi.fn();
        renderPanel({ ask: vi.fn() }, onClose);
        await userEvent.keyboard("{Escape}");
        expect(onClose).toHaveBeenCalled();
    });
});
