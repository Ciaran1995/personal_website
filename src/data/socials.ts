import linkedinIcon from "../assets/images/icon-logo-linkedin.png";
import githubIcon from "../assets/images/github-mark.png";
import youtubeIcon from "../assets/images/icon-logo-youtube.png";
import type { SocialLink } from "../types";

const socials: SocialLink[] = [
    {
        "imagehref": linkedinIcon,
        "link": "",
        "altDesc": "LinkedIn Icon",
        "display": true,
    },
    {
        "imagehref": githubIcon,
        "link": "",
        "altDesc": "Github Icon",
        "display": true,
    },
    {
        "imagehref": youtubeIcon,
        "link": "",
        "altDesc": "Youtube Icon",
        "display": false,
    },
]

export default socials;