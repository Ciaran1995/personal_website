import { NavLink } from "react-router-dom";
import type { NavItem } from "../types";
import styles from "./NavBar.module.css";

type NavBarProps = {
    items: readonly NavItem[];
};

const NavBar = ({ items }: NavBarProps) => (
    <nav aria-label="Main" className={styles.nav}>
        <ul className={styles.list}>
            {items.map(item => (
                <li key={item.path}>
                    <NavLink
                        to={item.path}
                        end
                        className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
                    >
                        {item.label}
                    </NavLink>
                </li>
            ))}
        </ul>
    </nav>
);

export default NavBar;
