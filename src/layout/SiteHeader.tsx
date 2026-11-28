import { Link } from "react-router-dom";
import profile from "../data/profile";
import { visibleNavigation } from "../data/navigation";
import NavBar from "./NavBar";
import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

const SiteHeader = () => (
    <header className={styles.header}>
        <div className={styles.inner}>
            <Link to="/" className={styles.brand}>
                <span className={styles.monogram} aria-hidden="true">{profile.initials}</span>
                <span className={styles.name}>{profile.name}</span>
            </Link>
            <div className={styles.actions}>
                <NavBar items={visibleNavigation} />
                <ThemeToggle />
                <MobileNav items={visibleNavigation} />
            </div>
        </div>
    </header>
);

export default SiteHeader;
