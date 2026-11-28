import type { SocialLink } from "../types";

// Socials shown on the site: switched on and with a URL filled in.
export const visibleSocials = (links: SocialLink[]): SocialLink[] =>
    links.filter(social => social.display && social.link);
