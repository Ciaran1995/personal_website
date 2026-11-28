import { Timeline, TimelineItem } from "../ui/Timeline";
import ExternalLink from "../ui/ExternalLink";
import type { CvEducation } from "../../types";

type EducationTimelineProps = {
    education: CvEducation[];
};

const EducationTimeline = ({ education }: EducationTimelineProps) => (
    <Timeline>
        {education.map(entry => (
            <TimelineItem
                key={`${entry.qualification}-${entry.institution}`}
                title={entry.qualification}
                subtitle={entry.institution}
                period={entry.period}
            >
                {(entry.details || entry.link) && (
                    <p>
                        {entry.details}
                        {entry.details && entry.link && " "}
                        {entry.link && <ExternalLink href={entry.link.url}>{entry.link.label}</ExternalLink>}
                    </p>
                )}
            </TimelineItem>
        ))}
    </Timeline>
);

export default EducationTimeline;
