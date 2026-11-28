import cv from "../../data/cv";
import profile from "../../data/profile";
import { createMockCvAssistant } from "./mockCvAssistant";
import type { CvAssistantClient } from "./types";

// Swap point: replace with an API-backed client once the backend exists.
export const cvAssistant: CvAssistantClient = createMockCvAssistant(cv, { name: profile.firstName });

export type { ChatMessage, CvAssistantClient } from "./types";
