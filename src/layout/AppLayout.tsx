import { Outlet } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import styles from "./AppLayout.module.css";

const AppLayout = () => (
    <div className={styles.shell}>
        <a href="#main-content" className={styles.skipLink}>Skip to content</a>
        <SiteHeader />
        <main id="main-content" className={styles.main}>
            <Outlet />
        </main>
        <SiteFooter />
    </div>
);

export default AppLayout;
