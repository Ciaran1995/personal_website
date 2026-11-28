import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Bookshelf from "./Bookshelf";

describe("Bookshelf", () => {
    it("links a book title only when it has a URL", () => {
        render(
            <Bookshelf
                books={[
                    { title: "Linked", author: "A", note: "n", url: "https://example.com/book" },
                    { title: "Unlinked", author: "B", note: "n" },
                ]}
            />
        );
        expect(screen.getAllByRole("link")).toHaveLength(1);
        expect(screen.getByRole("link", { name: /Linked/ })).toHaveAttribute("href", "https://example.com/book");
        expect(screen.getByText("Unlinked")).toBeInTheDocument();
    });
});
