import { interfaceIcons, signalIcons } from "@/components/ui/icons";
import { StatusBadge } from "@/components/ui/status-badge";

import { issueInfo, recommendations, signalFor, type Issue, type Submission } from "./data";
import type { Screening } from "./store";

/** Says where a submission stands. It's the same badge on the dashboard and its own page. */
export function ScreeningBadge({
  submission,
  screening,
  size,
}: {
  submission: Submission;
  screening: Screening;
  size?: "sm" | "md";
}) {
  const signal = signalFor(submission);
  const Signal = signalIcons[signal];
  const Screener = interfaceIcons.screener;
  if (screening.status === "progress") {
    return (
      <StatusBadge size={size} tone="info" icon={<Screener aria-hidden />}>
        <span className="sr-only">Screener: </span>
        {screening.screener}
      </StatusBadge>
    );
  }
  if (screening.status === "complete") {
    return <RecommendationBadge submission={submission} value={screening.recommendation} size={size} />;
  }
  return (
    <StatusBadge size={size} tone={signal === "multiple" ? "warning" : "neutral"} icon={<Signal aria-hidden />}>
      Needs review
    </StatusBadge>
  );
}

export function RecommendationBadge({
  submission,
  value,
  size,
}: {
  submission: Submission;
  value?: string;
  size?: "sm" | "md";
}) {
  const choice = recommendations.find((r) => r.value === value);
  const Signal = signalIcons[signalFor(submission)];
  if (!choice) return null;
  return (
    <StatusBadge size={size} tone={choice.tone} icon={<Signal aria-hidden />}>
      {choice.label}
    </StatusBadge>
  );
}

export function IssueBadge({ issue }: { issue: Issue }) {
  const info = issueInfo[issue];
  const Icon = issue.startsWith("cite") ? signalIcons.citations : signalIcons[info.icon];
  return (
    <StatusBadge size="md" tone="error" icon={<Icon aria-hidden />}>
      {info.label}
    </StatusBadge>
  );
}
