"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  DEFAULT_CHAPTERS,
  DEFAULT_REASONS,
  SAMPLE_CHAPTERS,
  SAMPLE_REASONS,
  type AnniversaryStory,
  type Chapter,
} from "@/data/anniversary";
import {
  chapterMarkers,
  daysCopy,
  daysSince,
  formatDays,
  formatLongDate,
  formatMonthYear,
  initialsOf,
  letterParagraphs,
  yearsCopy,
} from "@/lib/anniversary";
import { gsap, prefersReducedMotion, setupGsap } from "@/lib/story-motion";
import { PhotoArt } from "@/components/PhotoArt";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  BrandMark,
  ReplayIcon,
  SparkleIcon,
} from "@/components/Icons";
import { NameSparks } from "./NameSparks";
import { FinaleBurst } from "./FinaleBurst";

export const STORY_SECTIONS = [
  { id: "names", number: "02", label: "The Names" },
  { id: "years", number: "03", label: "The Years" },
  { id: "reasons", number: "04", label: "The Reasons" },
  { id: "letter", number: "05", label: "The Letter" },
  { id: "vows", number: "06", label: "The Vows" },
  { id: "forever", number: "07", label: "Forever" },
] as const;

export type StorySectionId = (typeof STORY_SECTIONS)[number]["id"];

const REASON_ORDINALS = ["One", "Two", "Three", "Four", "Five", "Six"];

const FINALE_SPARKS = [
  { left: "7%", top: "18%", size: 5, delay: "0s", duration: "3.8s" },
  { left: "16%", top: "68%", size: 4, delay: "1.2s", duration: "4.4s" },
  { left: "24%", top: "12%", size: 6, delay: "2.1s", duration: "3.4s" },
  { left: "31%", top: "82%", size: 5, delay: "0.6s", duration: "4.9s" },
  { left: "39%", top: "24%", size: 3, delay: "1.8s", duration: "3.1s" },
  { left: "46%", top: "8%", size: 4, delay: "0.3s", duration: "4.2s" },
  { left: "54%", top: "88%", size: 5, delay: "2.6s", duration: "3.7s" },
  { left: "61%", top: "16%", size: 5, delay: "1.5s", duration: "4.6s" },
  { left: "69%", top: "74%", size: 4, delay: "0.9s", duration: "3.3s" },
  { left: "76%", top: "28%", size: 6, delay: "2.9s", duration: "4.1s" },
  { left: "84%", top: "60%", size: 3, delay: "0.2s", duration: "4.8s" },
  { left: "91%", top: "22%", size: 5, delay: "1.7s", duration: "3.6s" },
  { left: "11%", top: "42%", size: 3, delay: "2.4s", duration: "4.5s" },
  { left: "88%", top: "84%", size: 4, delay: "1.1s", duration: "3.9s" },
  { left: "4%", top: "80%", size: 4, delay: "0.7s", duration: "5.1s" },
  { left: "95%", top: "46%", size: 3, delay: "2.2s", duration: "4.3s" },
] as const;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function StoryJourney({
  story,
  isSample,
  onStageChange,
  onReplay,
}: {
  story: AnniversaryStory;
  isSample: boolean;
  onStageChange: (id: StorySectionId) => void;
  onReplay: () => void;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const [openReasons, setOpenReasons] = useState<number[]>([]);

  const yearsInfo = yearsCopy(story.years);
  const chapters: Chapter[] = isSample ? SAMPLE_CHAPTERS : DEFAULT_CHAPTERS;
  const reasons = isSample ? SAMPLE_REASONS : DEFAULT_REASONS;
  const markers = chapterMarkers(story.since, story.years);
  const letter = letterParagraphs(story.message);
  const daysLabel = daysCopy(story.since, new Date());
  const dayCount = daysSince(story.since, new Date());
  const dayCountLabel =
    dayCount > 0 ? `${formatDays(dayCount)} days` : "day one";
  const allReasonsOpen = openReasons.length === reasons.length;

  const toggleReason = (index: number) => {
    setOpenReasons((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const frame = window.requestAnimationFrame(() => {
      root.focus({ preventScroll: true });
    });

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("[data-stage]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute(
            "data-stage",
          ) as StorySectionId | null;
          const meta = STORY_SECTIONS.find((item) => item.id === id);
          if (meta) onStageChange(meta.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [onStageChange]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    setupGsap();

    const ctx = gsap.context(() => {
      gsap.to(".story__beams", {
        yPercent: -16,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      gsap.to(".story__dust", {
        yPercent: -26,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      const intro = gsap.timeline({
        defaults: { ease: "expo.out" },
        delay: 0.08,
      });
      intro
        .from(".names__eyebrow", { opacity: 0, y: 14, duration: 0.65 })
        .from(".names__meta", { opacity: 0, y: 14, duration: 0.7 }, "-=0.42")
        .from(".names__scroll", { opacity: 0, y: 10, duration: 0.62 }, "-=0.44");

      const namesTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".stage--names",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });
      namesTl.to(
        ".names__pin",
        {
          scale: 1.2,
          yPercent: -7,
          opacity: 0,
          filter: "blur(7px)",
          ease: "power1.in",
          duration: 0.38,
        },
        0.62,
      );
      namesTl.to(
        ".names__halo",
        { scale: 1.32, opacity: 0.35, ease: "none", duration: 0.38 },
        0.62,
      );

      gsap.utils
        .toArray<HTMLElement>(".stage__head", root)
        .forEach((head) => {
          gsap.from(head.children, {
            opacity: 0,
            y: 28,
            duration: 0.85,
            ease: "expo.out",
            stagger: 0.08,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: head,
              start: "top 90%",
              once: true,
            },
          });
        });

      gsap.from(".reasons__grid .reason", {
        opacity: 0,
        y: 30,
        scale: 0.985,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.075,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".reasons__grid",
          start: "top 90%",
          once: true,
        },
      });

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".stage--reasons",
            start: "top 96%",
            end: "bottom 6%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          ".reasons",
          { y: 78, scale: 0.94, opacity: 0, filter: "blur(10px)" },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.24,
            ease: "power2.out",
          },
        )
        .to(".reasons", { duration: 0.56 })
        .to(".reasons", {
          y: -46,
          scale: 0.97,
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.2,
          ease: "power2.in",
        });

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".stage--letter",
            start: "top 98%",
            end: "bottom 12%",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          ".letter-wrap",
          {
            y: 120,
            scale: 0.82,
            rotateX: 6,
            opacity: 0,
            filter: "blur(12px)",
            transformPerspective: 1200,
            transformOrigin: "50% 40%",
          },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.34,
            ease: "power2.out",
          },
        )
        .to(".letter-wrap", { duration: 0.46 })
        .to(".letter-wrap", {
          y: -50,
          scale: 1.03,
          opacity: 0,
          filter: "blur(7px)",
          duration: 0.2,
          ease: "power2.in",
        });

      const letterReveal = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: ".letter",
          start: "top 86%",
          once: true,
        },
      });
      letterReveal
        .from(".letter", { opacity: 0, y: 44, scale: 0.985, duration: 0.95 })
        .from(
          ".letter__sent",
          {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.028,
          },
          "-=0.55",
        )
        .from(
          ".letter__sign",
          { opacity: 0, y: 12, duration: 0.6 },
          "-=0.25",
        );

      gsap.from(".vows__reveal", {
        opacity: 0,
        y: 30,
        duration: 0.85,
        ease: "expo.out",
        stagger: 0.08,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".stage--vows",
          start: "top 86%",
          once: true,
        },
      });

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".stage--vows",
            start: "top 96%",
            end: "bottom 10%",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          ".vows",
          { y: 70, scale: 0.92, opacity: 0, filter: "blur(9px)" },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.28,
            ease: "power2.out",
          },
        )
        .to(".vows", { duration: 0.52 })
        .to(".vows", {
          y: -40,
          scale: 1.04,
          opacity: 0,
          filter: "blur(6px)",
          duration: 0.2,
          ease: "power2.in",
        });

      gsap.to(".vows__rings svg", {
        rotate: 2.5,
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: ".stage--vows",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".stage--finale",
            start: "top 96%",
            end: "center 60%",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          ".finale",
          { y: 84, scale: 0.9, opacity: 0, filter: "blur(11px)" },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            ease: "power2.out",
          },
        );

      gsap.from(".finale__reveal", {
        opacity: 0,
        y: 34,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.09,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".stage--finale",
          start: "top 78%",
          once: true,
        },
      });
    }, root);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 880px)", () => {
      const section = root.querySelector<HTMLElement>(".stage--years");
      const track = root.querySelector<HTMLElement>(".years__track");
      const pin = root.querySelector<HTMLElement>(".years__pin");
      const viewport = root.querySelector<HTMLElement>(".years__viewport");
      if (!section || !track || !pin) return;
      const cards = Array.from(
        track.querySelectorAll<HTMLElement>(".year-card"),
      );

      const updateFocus = () => {
        const viewportWidth = viewport?.clientWidth ?? window.innerWidth;
        const viewportRect = viewport?.getBoundingClientRect();
        const center =
          (viewportRect?.left ?? 0) + viewportWidth / 2;
        const reach = viewportWidth * 0.62;
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;
          const focus = clamp01(
            1 - Math.abs(cardCenter - center) / reach,
          );
          card.style.setProperty("--focus", focus.toFixed(3));
        });
      };

      gsap.to(track, {
        x: () => {
          const viewportWidth = viewport?.clientWidth ?? window.innerWidth;
          return -Math.max(0, track.scrollWidth - viewportWidth);
        },
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: updateFocus,
          onRefresh: updateFocus,
        },
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
        .to(
          pin,
          {
            scale: 1.05,
            opacity: 0,
            filter: "blur(6px)",
            ease: "power1.in",
            duration: 0.16,
          },
          0.84,
        );

      gsap.to(".years__atmosphere", {
        yPercent: -10,
        xPercent: -3,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      window.requestAnimationFrame(updateFocus);

      return () => {
        cards.forEach((card) => card.style.removeProperty("--focus"));
      };
    });

    mm.add("(max-width: 879px)", () => {
      gsap.from(".years__track .year-card", {
        opacity: 0,
        y: 34,
        duration: 0.85,
        ease: "expo.out",
        stagger: 0.07,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".years__track",
          start: "top 90%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <main
      id="story-main"
      className="story__main"
      ref={rootRef}
      tabIndex={-1}
    >
      <section
        className="stage stage--names"
        data-stage="names"
        aria-labelledby="names-title"
      >
        <div className="names__pin">
          <div className="names__halo" aria-hidden="true" />
          <span
            className="names__ornament names__ornament--a"
            aria-hidden="true"
          >
            <SparkleIcon />
          </span>
          <span
            className="names__ornament names__ornament--b"
            aria-hidden="true"
          >
            <SparkleIcon />
          </span>

          <NameSparks />

          <div className="container names">
            <p className="eyebrow names__eyebrow">
              <SparkleIcon />
              For {story.to} · from {story.from}
            </p>

            <h1 id="names-title" className="names__title">
              <span className="names__line">{story.from}</span>
              <span className="names__line names__line--amp">&amp;</span>
              <span className="names__line">{story.to}</span>
            </h1>

            <p className="names__meta">
              <span>{yearsInfo.ofUs}</span>
              <span className="names__dot" aria-hidden="true">
                ·
              </span>
              <span>Since {formatMonthYear(story.since)}</span>
            </p>

            <p className="names__scroll" aria-hidden="true">
              Scroll gently
              <ArrowDownIcon />
            </p>
          </div>
        </div>
      </section>

      <section
        className="stage stage--years"
        data-stage="years"
        aria-labelledby="years-title"
      >
        <div className="years__pin">
          <div className="years__atmosphere" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="container stage__head years__head">
            <p className="eyebrow">03 — The Years</p>
            <h2 id="years-title" className="stage__title">
              {yearsInfo.phrase},{" "}
              <em className="em-gold">five chapters.</em>
            </h2>
            <p className="stage__lead">
              One frame for each season of us — each one painted in light for
              this edition.
            </p>
          </div>

          <div className="years__viewport">
            <ol className="years__track" aria-label="The chapters of us">
              {chapters.map((chapter, index) => (
                <li className="year-card" key={chapter.title}>
                  <figure className="year-card__figure">
                    <div className="year-card__frame-wrap">
                      <span
                        className="year-card__portal"
                        aria-hidden="true"
                      />
                      <div className="year-card__frame">
                        <div className="year-card__art">
                          <PhotoArt variant={chapter.art} />
                        </div>
                        <span
                          className="year-card__sheen"
                          aria-hidden="true"
                        />
                        <span
                          className="year-card__index"
                          aria-hidden="true"
                        >
                          0{index + 1}
                        </span>
                        <span className="year-card__marker">
                          {markers[index]}
                        </span>
                        <span
                          className="year-card__doorway"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                    <figcaption className="year-card__caption">
                      <h3 className="year-card__title">{chapter.title}</h3>
                      <p className="year-card__text">{chapter.caption}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        className="stage stage--reasons"
        data-stage="reasons"
        aria-labelledby="reasons-title"
      >
        <div className="container reasons">
          <div className="stage__head reasons__head">
            <p className="eyebrow">04 — The Reasons</p>
            <h2 id="reasons-title" className="stage__title">
              Why I would <em className="em-gold">choose you again.</em>
            </h2>
            <p className="stage__lead">
              Four quiet truths. Tap each card to open it — some things are
              better revealed slowly.
            </p>
          </div>

          <ul className="reasons__grid">
            {reasons.map((reason, index) => {
              const open = openReasons.includes(index);
              const ordinal = REASON_ORDINALS[index] ?? String(index + 1);
              return (
                <li key={reason}>
                  <button
                    type="button"
                    className={`reason${open ? " is-open" : ""}`}
                    aria-expanded={open}
                    onClick={() => toggleReason(index)}
                  >
                    <span
                      className="reason__face reason__front"
                      aria-hidden={open}
                    >
                      <span className="reason__top">
                        <SparkleIcon className="reason__spark" />
                        <span className="reason__kicker">Reason</span>
                      </span>
                      <span className="reason__numeral">{ordinal}</span>
                      <span className="reason__hint">
                        Tap to open
                        <ArrowRightIcon />
                      </span>
                    </span>
                    <span
                      className="reason__face reason__back"
                      aria-hidden={!open}
                    >
                      <span className="reason__mark" aria-hidden="true">
                        “
                      </span>
                      <span className="reason__text">{reason}</span>
                      <span className="reason__sign">
                        I choose you again
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <p
            className="reasons__status"
            data-complete={allReasonsOpen}
            aria-live="polite"
          >
            {allReasonsOpen
              ? "All four opened. And still — you."
              : openReasons.length === 0
                ? "Four reasons, waiting to be opened"
                : `${openReasons.length} of ${reasons.length} opened`}
          </p>
        </div>
      </section>

      <section
        className="stage stage--letter"
        data-stage="letter"
        aria-labelledby="letter-title"
      >
        <div className="container letter-wrap">
          <div className="letter__portal" aria-hidden="true" />
          <div className="stage__head letter-head">
            <p className="eyebrow">05 — The Letter</p>
            <h2 id="letter-title" className="stage__title">
              What I wrote <em className="em-gold">for you.</em>
            </h2>
          </div>

          <article
            className="letter"
            aria-label={`A letter for ${story.to}`}
          >
            <div className="letter__ornament" aria-hidden="true">
              <SparkleIcon />
            </div>
            <p className="letter__to">To {story.to},</p>
            <div className="letter__body">
              {letter.map((sentences, paragraphIndex) => (
                <p className="letter__para" key={paragraphIndex}>
                  {sentences.map((sentence, sentenceIndex) => (
                    <span className="letter__sent" key={sentenceIndex}>
                      {sentence}
                      {sentenceIndex < sentences.length - 1 ? " " : ""}
                    </span>
                  ))}
                </p>
              ))}
            </div>
            <div className="letter__sign">
              <p className="letter__closing">Always,</p>
              <p className="letter__from">{story.from}</p>
              <p className="letter__date">
                {formatLongDate(story.since)} · {daysLabel} of us
              </p>
            </div>
            <div className="letter__seal" aria-hidden="true">
              <span>
                {initialsOf(story.from)}
                {initialsOf(story.to)}
              </span>
            </div>
          </article>
        </div>
      </section>

      <section
        className="stage stage--vows"
        data-stage="vows"
        aria-labelledby="vows-title"
      >
        <div className="vows__halo" aria-hidden="true" />
        <div className="container vows">
          <p className="eyebrow vows__reveal">06 — The Vows</p>
          <h2
            id="vows-title"
            className="stage__title stage__title--xl vows__reveal"
          >
            Two rings.
            <br />
            <em className="em-gold">One light.</em>
          </h2>

          <div className="vows__rings vows__reveal" aria-hidden="true">
            <svg viewBox="0 0 220 110" fill="none" focusable="false">
              <defs>
                <linearGradient
                  id="vow-gold"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0" stopColor="#fbeccd" />
                  <stop offset="0.48" stopColor="#d9ab5f" />
                  <stop offset="1" stopColor="#8e6129" />
                </linearGradient>
              </defs>
              <circle
                cx="78"
                cy="55"
                r="38"
                stroke="url(#vow-gold)"
                strokeWidth="4.5"
              />
              <circle
                cx="142"
                cy="55"
                r="38"
                stroke="url(#vow-gold)"
                strokeWidth="4.5"
              />
              <circle
                cx="78"
                cy="55"
                r="33"
                stroke="#fff4dc"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <circle
                cx="142"
                cy="55"
                r="33"
                stroke="#fff4dc"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <path
                d="M110 21c2.6-2.2 5.4-2.4 8.2-.8"
                stroke="#fff4dc"
                strokeOpacity="0.55"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M110 89c-2.6 2.2-5.4 2.4-8.2.8"
                stroke="#fff4dc"
                strokeOpacity="0.4"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M110 50.5c.9 3.9 2.4 5.4 6.3 6.3-3.9.9-5.4 2.4-6.3 6.3-.9-3.9-2.4-5.4-6.3-6.3 3.9-.9 5.4-2.4 6.3-6.3Z"
                fill="#fff4dc"
              />
            </svg>
          </div>

          <p className="vows__copy vows__reveal">
            Not a promise of perfect days — a promise that whatever the day
            brings, it will be met hand in hand.
          </p>
          <p className="vows__names vows__reveal">
            {story.from} <span>&amp;</span> {story.to}
          </p>
        </div>
      </section>

      <section
        className="stage stage--finale"
        data-stage="forever"
        aria-labelledby="forever-title"
      >
        <div className="finale__bloom" aria-hidden="true">
          <span className="finale__rays" />
          <span className="finale__ring finale__ring--a" />
          <span className="finale__ring finale__ring--b" />
          <span className="finale__ring finale__ring--c" />
          <span className="finale__core" />
        </div>
        <FinaleBurst />

        <div className="finale__sparkles" aria-hidden="true">
          {FINALE_SPARKS.map((spark, index) => (
            <span
              key={index}
              style={{
                left: spark.left,
                top: spark.top,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                animationDelay: spark.delay,
                animationDuration: spark.duration,
              }}
            />
          ))}
        </div>

        <div className="container finale">
          <p className="eyebrow finale__reveal">07 — Forever</p>
          <h2 id="forever-title" className="finale__title">
            <span className="finale__title-line finale__reveal">
              Every year,
            </span>
            <span className="finale__title-line finale__title-line--gold finale__reveal">
              I choose you.
            </span>
          </h2>

          <div className="finale__crest finale__reveal">
            <p className="finale__names">
              <span>{story.from}</span>
              <em>&amp;</em>
              <span>{story.to}</span>
            </p>
            <p className="finale__years">{yearsInfo.ofUs}</p>
          </div>

          <p className="finale__sub finale__reveal">
            {dayCountLabel} of us, since {formatMonthYear(story.since)}.{" "}
            <span className="finale__sub-final">And every one after.</span>
          </p>

          <div className="finale__actions finale__reveal">
            <button
              type="button"
              className="btn btn--gold"
              onClick={onReplay}
            >
              <ReplayIcon />
              Replay our story
            </button>
            <Link href="/#create" className="btn btn--ghost">
              Create your own
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="finale__brand finale__reveal">
            <BrandMark small />
            <span className="finale__brand-note">
              Made with care · AquiraCraft
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
