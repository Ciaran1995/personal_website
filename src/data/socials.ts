import linkedinIcon from "../assets/images/icon-logo-linkedin.png";
import githubIcon from "../assets/images/github-mark.png";
import githubIconWhite from "../assets/images/github-mark-white.png";
import youtubeIcon from "../assets/images/icon-logo-youtube.png";
import type { SocialLink } from "../types";

// Links with an empty `link` are hidden until a URL is added.
const socials: SocialLink[] = [
    {
        "label": "LinkedIn",
        "imagehref": linkedinIcon,
        "link": "",
        "display": true,
    },
    {
        "label": "GitHub",
        "imagehref": githubIcon,
        "darkImagehref": githubIconWhite,
        "link": "",
        "display": true,
    },
    {
        "label": "YouTube",
        "imagehref": youtubeIcon,
        "link": "",
        "display": false,
    },
]

export default socials;
