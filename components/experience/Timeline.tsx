"use client";

import { useId, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/icons";
import type { TimelineEntry } from "@/lib/content";
import styles from "./Timeline.module.css";

export function formatDates(entry: Pick<TimelineEntry, "start" | "end">): string {
  return entry.end ? `${entry.start} to ${entry.end}` : `${entry.start} - Present`;
}

type Props = {
  entries: TimelineEntry[];
  id?: string;
  visibleCount?: number;
};

type EntryProps = {
  entry: TimelineEntry;
  latest: boolean;
  extra: boolean;
  firstExtra: boolean;
};

function Entry({ entry, latest, extra, firstExtra }: EntryProps) {
  const [open, setOpen] = useState(false);
  const pointsId = useId();
  const hasPoints = entry.points.length > 0;

  return (
    <li
      className={styles.entry}
      data-open={open || undefined}
      data-extra={extra || undefined}
      data-first-extra={firstExtra || undefined}
      tabIndex={firstExtra ? -1 : undefined}
    >
      <span className={`${styles.marker} ${latest ? styles.markerLatest : ""}`} aria-hidden="true" />
      <div className={styles.head}>
        <p className={styles.dates}>{formatDates(entry)}</p>
        <h3 className={styles.title}>
          {hasPoints ? (
            <button
              type="button"
              className={styles.toggle}
              aria-expanded={open}
              aria-controls={pointsId}
              onClick={() => setOpen((current) => !current)}
            >
              {entry.title}
              <ChevronDownIcon size={20} className={styles.chevron} />
            </button>
          ) : (
            entry.title
          )}
        </h3>
        <p className={styles.org}>{entry.org}</p>
      </div>
      {hasPoints && (
        <ul id={pointsId} className={styles.points}>
          {entry.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Timeline({ entries, id, visibleCount = entries.length }: Props) {
  return (
    <ol id={id} role="list" className={`reveal-group ${styles.timeline}`}>
      {entries.map((entry, index) => (
        <Entry
          key={`${entry.title}-${entry.start}`}
          entry={entry}
          latest={index === 0}
          extra={index >= visibleCount}
          firstExtra={index === visibleCount}
        />
      ))}
    </ol>
  );
}
