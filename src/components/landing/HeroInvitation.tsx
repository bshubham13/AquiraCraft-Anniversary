"use client";

import Link from "next/link";
import type { AnniversaryStory } from "@/data/anniversary";
import { formatMonthYear, initialsOf, yearsCopy } from "@/lib/anniversary";
import { ArrowUpRightIcon, BrandGlyph } from "@/components/Icons";
import { useDepthTilt } from "@/hooks/use-depth-tilt";

const SPARKS = [
  { left: "6%", top: "20%", size: 4, delay: "0s" },
  { left: "16%", top: "66%", size: 3, delay: "1.2s" },
  { left: "88%", top: "14%", size: 3, delay: "0.5s" },
  { left: "93%", top: "54%", size: 5, delay: "1.7s" },
  { left: "78%", top: "88%", size: 3, delay: "0.9s" },
  { left: "12%", top: "90%", size: 4, delay: "2.1s" },
  { left: "48%", top: "4%", size: 3, delay: "1.4s" },
  { left: "64%", top: "96%", size: 3, delay: "0.2s" },
];

export function HeroInvitation({ sample }: { sample: AnniversaryStory }) {
  const stageRef = useDepthTilt<HTMLDivElement>(5.4);
  const years = yearsCopy(sample.years);

  return (
    <div className="hero-stage" ref={stageRef}>
      <div className="hero-stage__orbit hero-stage__orbit--a" aria-hidden="true" />
      <div className="hero-stage__orbit hero-stage__orbit--b" aria-hidden="true" />
      <div className="hero-stage__orbit hero-stage__orbit--c" aria-hidden="true" />
      <div className="hero-stage__glow" aria-hidden="true" />

      <Link
        href="/story"
        className="invite"
        aria-label={`Open the sample anniversary journey for ${sample.from} and ${sample.to}`}
      >
        <span className="invite__arch" aria-hidden="true" />
        <span className="invite__stars" aria-hidden="true">
          {SPARKS.map((spark, index) => (
            <span
              key={index}
              className="invite__star"
              style={{
                left: spark.left,
                top: spark.top,
                width: spark.size,
                height: spark.size,
                animationDelay: spark.delay,
              }}
            />
          ))}
        </span>
        <span className="invite__sheen" aria-hidden="true" />
        <span className="invite__frame" aria-hidden="true" />

        <span className="invite__top">
          <span className="invite__brand">
            <BrandGlyph className="invite__brand-glyph" />
            <span>AquiraCraft</span>
          </span>
          <span className="invite__edition">Private invitation</span>
        </span>

        <span className="invite__seal" aria-hidden="true">
          <span className="invite__seal-inner">
            <span>{initialsOf(sample.from)}</span>
            <i>&amp;</i>
            <span>{initialsOf(sample.to)}</span>
          </span>
        </span>

        <span className="invite__body">
          <span className="invite__kicker">
            Together since {formatMonthYear(sample.since)}
          </span>
          <span className="invite__names">
            <span>{sample.from}</span>
            <em>&amp;</em>
            <span>{sample.to}</span>
          </span>
          <span className="invite__rule" aria-hidden="true" />
          <span className="invite__tagline">
            {years.ofUs} <span aria-hidden="true">·</span>{" "}
            <em>one story</em>
          </span>
        </span>

        <span className="invite__cta">
          <span>Open the sample journey</span>
          <ArrowUpRightIcon />
        </span>
      </Link>

      <div className="hero-chip hero-chip--years" aria-hidden="true">
        <span className="hero-chip__label">The years</span>
        <span className="hero-chip__value">{years.short}</span>
      </div>

      <div className="hero-chip hero-chip--for" aria-hidden="true">
        <span className="hero-chip__dot" />
        <span>
          For {sample.to}, from {sample.from}
        </span>
      </div>
    </div>
  );
}
