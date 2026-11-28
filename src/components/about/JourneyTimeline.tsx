import { Timeline, TimelineItem } from "../ui/Timeline";
import type { JourneyStep } from "../../types";

type JourneyTimelineProps = {
    steps: JourneyStep[];
};

const JourneyTimeline = ({ steps }: JourneyTimelineProps) => (
    <Timeline>
        {steps.map(step => (
            <TimelineItem key={`${step.period}-${step.title}`} title={step.title} period={step.period}>
                <p>{step.description}</p>
            </TimelineItem>
        ))}
    </Timeline>
);

export default JourneyTimeline;
