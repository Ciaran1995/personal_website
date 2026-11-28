import { Link } from "react-router-dom";
import profile from "../data/profile";
import { visibleNavigation } from "../data/navigation";
import SocialLinks from "../components/ui/SocialLinks";
import styles from "./SiteFooter.module.css";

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
            <SocialLinks variant="compact" />
            <p className={styles.meta}>
                © {new Date().getFullYear()} {profile.name} · Built with React
                <span className={styles.pi} title="3.14159…" aria-hidden="true">π</span>
            </p>
        </div>
    </footer>
);

export default SiteFooter;
