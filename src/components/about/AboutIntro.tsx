import type { Profile } from "../../types";
import styles from "./AboutIntro.module.css";

type AboutIntroProps = {
    profile: Profile;
    paragraphs: string[];
};

const AboutIntro = ({ profile, paragraphs }: AboutIntroProps) => (
    <div className={styles.intro}>
        {profile.portrait ? (
            <img src={profile.portrait} alt={`Portrait of ${profile.name}`} className={styles.portrait} />
        ) : (
            <div className={`${styles.portrait} ${styles.placeholder}`} role="img" aria-label="Portrait coming soon">
                {profile.initials}
            </div>
        )}
        <div className={styles.text}>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
    </div>
);

export default AboutIntro;
