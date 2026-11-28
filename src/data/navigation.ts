import type { NavItem } from "../types";

const navigation = [
    { label: "Home", path: "/", showInNav: true },
    { label: "About", path: "/about", showInNav: true },
    { label: "CV", path: "/cv", showInNav: true },
    { label: "Projects", path: "/projects", showInNav: true },
    { label: "Certificates", path: "/certificates", showInNav: true },
    { label: "Contact", path: "/contact", showInNav: true },
] as const satisfies readonly NavItem[];

export type NavPath = (typeof navigation)[number]["path"];

export const visibleNavigation: readonly NavItem[] = navigation.filter(item => item.showInNav);

export default navigation;
