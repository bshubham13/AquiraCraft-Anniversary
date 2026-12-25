"use client";

import { useEffect, useRef, useState } from "react";
import type { AnniversaryStory } from "@/data/anniversary";
import {
  formatMonthYear,
  initialsOf,
  yearsCopy,
} from "@/lib/anniversary";
import { SparkleIcon } from "@/components/Icons";

export function SealedGate({
  story,
  onOpen,
}: {
  story: AnniversaryStory;
  onOpen: () => void;
}) {
  const [breaking, setBreaking] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const breakSeal = () => {
    if (breaking) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onOpen();
      return;
    }
    setBreaking(true);
    timer.current = window.setTimeout(onOpen, 780);
  };

  return (
    <div
      className={`gate${breaking ? " is-breaking" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
    >
      <div className="gate__glow" aria-hidden="true" />
      <div className="gate__stars" aria-hidden="true" />

      <div className="gate__inner">
        <p className="eyebrow gate__eyebrow">
          <SparkleIcon />
          A private invitation
        </p>

        <div className="gate__card">
          <span
            className="gate__corner gate__corner--tl"
            aria-hidden="true"
          />
          <span
            className="gate__corner gate__corner--tr"
            aria-hidden="true"
          />
          <span
            className="gate__corner gate__corner--bl"
            aria-hidden="true"
          />
          <span
            className="gate__corner gate__corner--br"
            aria-hidden="true"
          />

          <p className="gate__for">For</p>
          <h1 id="gate-title" className="gate__name">
            {story.to}
          </h1>
          <p className="gate__from">from {story.from}, with love</p>

          <button
            type="button"
            className="gate__seal"
            onClick={breakSeal}
            disabled={breaking}
            aria-label={`Break the seal and open ${story.to}'s anniversary journey`}
          >
            <span className="gate__seal-inner" aria-hidden="true">
              <span className="gate__initial">{initialsOf(story.from)}</span>
              <span className="gate__amp">&amp;</span>
              <span className="gate__initial">{initialsOf(story.to)}</span>
            </span>
            <span className="gate__seal-star" aria-hidden="true">
              <SparkleIcon />
            </span>
          </button>

          <p className="gate__hint" aria-live="polite">
            {breaking ? "Opening…" : "Tap the seal to open"}
          </p>

          <div className="gate__meta">
            <span>{yearsCopy(story.years).ofUs}</span>
            <span aria-hidden="true">·</span>
            <span>Since {formatMonthYear(story.since)}</span>
          </div>
        </div>

        <p className="gate__quiet">Seven chapters, sealed just for you.</p>
      </div>
    </div>
  );
}
