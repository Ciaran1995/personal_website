import Tag from "../ui/Tag";
import type { SkillGroup } from "../../types";
import styles from "./SkillGroups.module.css";

type SkillGroupsProps = {
    groups: SkillGroup[];
};

const SkillGroups = ({ groups }: SkillGroupsProps) => (
    <dl className={styles.groups}>
        {groups.map(group => (
            <div key={group.name} className={styles.group}>
                <dt className={styles.name}>{group.name}</dt>
                <dd className={styles.skills}>
                    <ul className={styles.tags}>
                        {group.skills.map(skill => <li key={skill}><Tag>{skill}</Tag></li>)}
                    </ul>
                </dd>
            </div>
        ))}
    </dl>
);

export default SkillGroups;
