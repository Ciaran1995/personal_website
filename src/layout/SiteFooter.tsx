import { Link } from "react-router-dom";
import profile from "../data/profile";
import { visibleNavigation } from "../data/navigation";
import styles from "./SiteFooter.module.css";

// TODO (step 4): add <SocialLinks variant="compact" /> once the component exists.
const SiteFooter = () => (
    <footer className={styles.footer}>
        <div className={styles.inner}>
            <nav aria-label="Footer">
                <ul className={styles.links}>
                    {visibleNavigation.map(item => (
                        <li key={item.path}>
                            <Link to={item.path} className={styles.link}>{item.label}</Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <p className={styles.meta}>
                © {new Date().getFullYear()} {profile.name} · Built with React
                <span className={styles.pi} title="3.14159…" aria-hidden="true">π</span>
            </p>
        </div>
    </footer>
);

export default SiteFooter;
