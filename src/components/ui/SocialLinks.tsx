import defaultSocials from "../../data/socials";
import type { SocialLink } from "../../types";
import { visibleSocials } from "../../utils/socials";
import ExternalLink from "./ExternalLink";
import styles from "./SocialLinks.module.css";

type SocialLinksProps = {
    variant?: "compact" | "full";
    links?: SocialLink[];
};

const SocialLinks = ({ variant = "compact", links = defaultSocials }: SocialLinksProps) => {
    const visible = visibleSocials(links);
    if (visible.length === 0) return null;

    return (
        <ul className={`${styles.list} ${styles[variant]}`}>
            {visible.map(social => (
                <li key={social.label}>
                    <ExternalLink
                        href={social.link}
                        className={styles.link}
                        aria-label={variant === "compact" ? social.label : undefined}
                    >
                        <img
                            src={social.imagehref}
                            alt=""
                            className={social.darkImagehref ? `${styles.icon} ${styles.lightOnly}` : styles.icon}
                        />
                        {social.darkImagehref && (
                            <img src={social.darkImagehref} alt="" className={`${styles.icon} ${styles.darkOnly}`} />
                        )}
                        {variant === "full" && <span>{social.label}</span>}
                    </ExternalLink>
                </li>
            ))}
        </ul>
    );
};

export default SocialLinks;
