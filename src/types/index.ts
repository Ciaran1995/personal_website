export type Interest = {
    title: string;
    info: string;
    icon: string;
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
};
