"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { AnniversaryStory } from "@/data/anniversary";
import { resolveStoryHash, sampleStory } from "@/lib/anniversary";
import { gsap, prefersReducedMotion, setupGsap } from "@/lib/story-motion";
import { useAmbientSound } from "@/hooks/use-ambient-sound";
import { useStoryScroll } from "@/hooks/use-story-scroll";
import {
  AlertIcon,
  ArrowRightIcon,
  BrandMark,
  SoundOffIcon,
  SoundOnIcon,
} from "@/components/Icons";
import { SealedGate } from "./SealedGate";
import { SilkBackdrop } from "./SilkBackdrop";
import {
  STORY_SECTIONS,
  StoryJourney,
  type StorySectionId,
} from "./StoryJourney";

const OPEN_STREAKS = [
  { angle: -14, delay: 0.02 },
  { angle: 18, delay: 0.1 },
  { angle: 42, delay: 0.04 },
  { angle: -38, delay: 0.14 },
  { angle: 72, delay: 0.06 },
  { angle: -68, delay: 0.12 },
  { angle: 108, delay: 0.02 },
  { angle: -106, delay: 0.16 },
  { angle: 144, delay: 0.08 },
  { angle: -142, delay: 0.04 },
] as const;

type Phase = "loading" | "gate" | "open" | "invalid";

export function StoryExperience() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [story, setStory] = useState<AnniversaryStory | null>(null);
  const [isSample, setIsSample] = useState(true);
  const [runId, setRunId] = useState(0);
  const [activeStage, setActiveStage] = useState<StorySectionId>("names");
  const progressRef = useRef<HTMLSpanElement>(null);
  const sound = useAmbientSound();

  useStoryScroll(phase === "open");

  useEffect(() => {
    const apply = () => {
      const resolution = resolveStoryHash(window.location.hash);
      if (resolution.kind === "invalid") {
        setStory(null);
        setPhase("invalid");
        return;
      }

      const nextStory =
        resolution.kind === "sample" ? sampleStory() : resolution.story;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const scrollTimer = window.setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }, 0);

      setStory(nextStory);
      setIsSample(resolution.kind === "sample");
      setActiveStage("names");

      if (reduced) {
        setRunId((value) => value + 1);
        setPhase("open");
      } else {
        setPhase("gate");
      }
      return scrollTimer;
    };

    let timer = apply();
    const onHashChange = () => {
      if (timer) window.clearTimeout(timer);
      timer = apply();
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useEffect(() => {
    if (phase !== "open") return;
    const bar = progressRef.current;
    if (!bar) return;

    bar.style.transform = "scaleX(0)";
    if (prefersReducedMotion()) {
      bar.style.transform = "scaleX(1)";
      return;
    }

    setupGsap();
    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      bar.style.transform = "";
    };
  }, [phase, runId]);

  const openJourney = useCallback(() => {
    setPhase("open");
    setRunId((value) => value + 1);
    setActiveStage("names");
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    setActiveStage("names");
    setPhase("gate");
  }, []);

  const handleStageChange = useCallback((id: StorySectionId) => {
    setActiveStage(id);
  }, []);

  const activeMeta =
    STORY_SECTIONS.find((section) => section.id === activeStage) ??
    STORY_SECTIONS[0];

  return (
    <div
      className={`story${phase === "gate" ? " is-sealed" : ""}${
        phase === "open" ? " is-open" : ""
      }`}
    >
      <div className="story__atmosphere" aria-hidden="true">
        <div className="story__silk story__silk--a" />
        <div className="story__silk story__silk--b" />
        <div className="story__stars" />
        <SilkBackdrop />
        <div className="story__beams">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="story__dust" />
        <div className="story__vignette" />
        <div className="grain" />
      </div>

      {phase === "loading" && (
        <div className="story-loading" role="status" aria-live="polite">
          <div className="story-loading__seal" aria-hidden="true">
            <span>AC</span>
          </div>
          <p>Opening your invitation…</p>
        </div>
      )}

      {phase === "invalid" && (
        <div className="story-invalid">
          <div className="story-invalid__card">
            <p className="eyebrow">
              <AlertIcon />
              Link not recognised
            </p>
            <h1>This invitation couldn’t be opened.</h1>
            <p>
              The link may be incomplete or slightly altered. Check that you
              copied the whole address — or step inside the sample journey
              first.
            </p>
            <div className="story-invalid__actions">
              <a href="/story" className="btn btn--gold">
                Open the sample journey
                <ArrowRightIcon />
              </a>
              <a href="/#create" className="btn btn--ghost">
                Create your own
              </a>
            </div>
          </div>
        </div>
      )}

      {phase === "gate" && story && (
        <SealedGate story={story} onOpen={openJourney} />
      )}

      {phase === "open" && story && (
        <>
          <a className="skip-link" href="#story-main">
            Skip to the journey
          </a>

          <div className="story__rush" aria-hidden="true" key={runId}>
            {OPEN_STREAKS.map((streak, index) => (
              <span
                key={index}
                style={
                  {
                    "--angle": `${streak.angle}deg`,
                    "--delay": `${streak.delay}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <header className="story-top">
            <div className="story-top__progress" aria-hidden="true">
              <span ref={progressRef} />
            </div>
            <div className="story-top__inner">
              <Link
                href="/"
                className="story-top__brand"
                aria-label="AquiraCraft home"
              >
                <BrandMark small />
              </Link>

              <p className="story-top__chapter" aria-hidden="true">
                <span className="story-top__num">{activeMeta.number}</span>
                <span className="story-top__sep">·</span>
                {activeMeta.label}
              </p>

              {sound.supported ? (
                <button
                  type="button"
                  className="story-top__sound"
                  onClick={() => {
                    void sound.toggle();
                  }}
                  aria-pressed={sound.enabled}
                  aria-label={
                    sound.enabled
                      ? "Turn ambient sound off"
                      : "Turn ambient sound on"
                  }
                >
                  {sound.enabled ? <SoundOnIcon /> : <SoundOffIcon />}
                  <span>{sound.enabled ? "Sound on" : "Sound off"}</span>
                </button>
              ) : (
                <span aria-hidden="true" />
              )}
            </div>
          </header>

          <StoryJourney
            key={runId}
            story={story}
            isSample={isSample}
            onStageChange={handleStageChange}
            onReplay={replay}
          />
        </>
      )}
    </div>
  );
}
