import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutIntro from "./AboutIntro";
import type { Profile } from "../../types";

const profile: Profile = {
    name: "Jane Doe",
    firstName: "Jane",
    initials: "JD",
    role: "Role",
    bio: "Bio",
    email: "jane@example.com",
    location: "UK",
};

describe("AboutIntro", () => {
    it("shows a monogram placeholder until a portrait is provided", () => {
        render(<AboutIntro profile={profile} paragraphs={["Hello"]} />);
        expect(screen.getByRole("img", { name: "Portrait coming soon" })).toHaveTextContent("JD");
    });

    it("shows the portrait when one is provided", () => {
        render(<AboutIntro profile={{ ...profile, portrait: "/me.jpg" }} paragraphs={["Hello"]} />);
        expect(screen.getByRole("img", { name: "Portrait of Jane Doe" })).toHaveAttribute("src", "/me.jpg");
    });
});
