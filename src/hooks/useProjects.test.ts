import { describe, expect, it } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import useProjects from "./useProjects";
import type { Project } from "../types";

const project: Project = {
    slug: "a",
    title: "A",
    summary: "",
    tags: [],
    status: "complete",
    featured: false,
};

describe("useProjects", () => {
    it("starts loading, then returns the source's projects", async () => {
        const source = { list: () => Promise.resolve([project]) };
        const { result } = renderHook(() => useProjects(source));
        expect(result.current.status).toBe("loading");
        await waitFor(() => expect(result.current).toEqual({ status: "ready", projects: [project] }));
    });

    it("reports an error when the source fails", async () => {
        const source = { list: () => Promise.reject(new Error("down")) };
        const { result } = renderHook(() => useProjects(source));
        await waitFor(() => expect(result.current.status).toBe("error"));
    });
});
