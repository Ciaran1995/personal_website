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
    title: string;
    issuer: string;
    completed: string;
    skills: string[];
    image: string;
    url?: string;
    file?: string;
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

export type CvExperience = {
    role: string;
    organisation: string;
    period: string;
    location?: string;
    highlights: string[];
    tags?: string[];
};

export type CvEducation = {
    qualification: string;
    institution: string;
    period: string;
    details?: string;
    link?: { label: string; url: string };
};

export type Publication = {
    title: string;
    authors: string;
    venue: string;
    year: number;
    url?: string;
};

export type SkillGroup = {
    name: string;
    skills: string[];
};

export type Cv = {
    updated: string;
    summary: string;
    pdfUrl?: string;
    experience: CvExperience[];
    education: CvEducation[];
    publications: Publication[];
    skills: SkillGroup[];
};

export type AvailabilityStatus = "open" | "limited" | "closed";

export type Availability = {
    status: AvailabilityStatus;
    headline: string;
    openTo: string[];
};

export type ContactDetails = {
    timeZone: string;
    responseTime: string;
    availability: Availability;
};
