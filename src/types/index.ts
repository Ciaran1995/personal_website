export type Interest = {
    title: string;
    info: string;
    icon?: string;
};

export type SocialLink = {
    label: string;
    imagehref: string;
    darkImagehref?: string;
    link: string;
    display: boolean;
};

export type CertificateData = {
    image: string;
    url: string;
};

export type NavItem = {
    label: string;
    path: string;
    showInNav: boolean;
};

export type Profile = {
    name: string;
    firstName: string;
    initials: string;
    role: string;
    bio: string;
    email: string;
    location: string;
    portrait?: string;
};

export type ProjectStatus = "in-progress" | "complete" | "archived";

export type Project = {
    slug: string;
    title: string;
    summary: string;
    tags: string[];
    status: ProjectStatus;
    featured: boolean;
    image?: string;
    repoUrl?: string;
    demoUrl?: string;
};

export type NowItem = {
    label: string;
    text: string;
};

export type Now = {
    updated: string;
    items: NowItem[];
};

export type CtaLink = {
    label: string;
    to: string;
    variant?: "primary" | "secondary" | "ghost";
};

export type JourneyStep = {
    period: string;
    title: string;
    description: string;
};

export type Principle = {
    title: string;
    description: string;
};

export type Hobby = {
    title: string;
    description: string;
};

export type Book = {
    title: string;
    author: string;
    note: string;
    url?: string;
};
