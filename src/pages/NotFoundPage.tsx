import { useLocation } from "react-router-dom";
import { LinkButton } from "../components/ui/Button";
import piDots from "../assets/images/pi_dots_autumn.png";
import styles from "./NotFoundPage.module.css";

const NotFoundPage = () => {
  const { pathname } = useLocation();

  return (
    <div className={styles.page}>
      <div className={styles.dots} style={{ backgroundImage: `url(${piDots})` }} aria-hidden="true" />
      <div className={styles.content}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.path}>
          Nothing lives at <code>{pathname}</code>
        </p>
        <p className={styles.joke}>
          This page was in a superposition of existing and not existing. You've just observed it, and it collapsed the wrong way.
        </p>
        <div className={styles.actions}>
          <LinkButton to="/">Back to home</LinkButton>
          <LinkButton to="/contact" variant="secondary">Report a broken link</LinkButton>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
