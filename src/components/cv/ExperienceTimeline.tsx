import { Timeline, TimelineItem } from "../ui/Timeline";
import Tag from "../ui/Tag";
import type { CvExperience } from "../../types";
import styles from "./CvTimelines.module.css";

type ExperienceTimelineProps = {
    experience: CvExperience[];
};

const ExperienceTimeline = ({ experience }: ExperienceTimelineProps) => (
    <Timeline>
        {experience.map(job => (
            <TimelineItem
                key={`${job.role}-${job.organisation}-${job.period}`}
                title={job.role}
                subtitle={job.location ? `${job.organisation} · ${job.location}` : job.organisation}
                period={job.period}
            >
                <ul className={styles.highlights}>
                    {job.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
                {job.tags && job.tags.length > 0 && (
                    <ul className={styles.tags} aria-label="Skills used">
                        {job.tags.map(tag => <li key={tag}><Tag>{tag}</Tag></li>)}
                    </ul>
                )}
            </TimelineItem>
        ))}
    </Timeline>
);

export default ExperienceTimeline;
