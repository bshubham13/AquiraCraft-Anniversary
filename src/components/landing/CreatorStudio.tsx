"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  DEFAULT_CHAPTERS,
  LIMITS,
  type AnniversaryStory,
} from "@/data/anniversary";
import {
  buildStoryUrl,
  draftToStory,
  formatMonthYear,
  todayIso,
  validateDraft,
  whatsappShareUrl,
  yearsCopy,
  yearsSince,
  type DraftErrors,
  type DraftField,
  type StoryDraft,
} from "@/lib/anniversary";
import {
  AlertIcon,
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  ExternalIcon,
  LockIcon,
  SparkleIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { PhotoArt } from "@/components/PhotoArt";

type CopyState = "idle" | "copying" | "copied" | "error";

const EMPTY_DRAFT: StoryDraft = {
  from: "",
  to: "",
  since: "",
  message: "",
};

const FIELD_ORDER: DraftField[] = ["from", "to", "since", "message"];

interface LinkResult {
  story: AnniversaryStory;
  url: string;
}

function FieldMessage({
  id,
  error,
  hint,
}: {
  id: string;
  error?: string;
  hint?: ReactNode;
}) {
  if (error) {
    return (
      <p className="field__error" id={id} role="alert">
        <AlertIcon />
        <span>{error}</span>
      </p>
    );
  }
  if (hint) {
    return (
      <p className="field__hint" id={id}>
        {hint}
      </p>
    );
  }
  return null;
}

export function CreatorStudio() {
  const [form, setForm] = useState<StoryDraft>(EMPTY_DRAFT);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<LinkResult | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const linkInputRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  const errors: DraftErrors = submitted ? validateDraft(form) : {};
  const today = todayIso();

  const preview = useMemo(() => {
    const since = form.since.trim();
    if (!since || since > today) return null;
    try {
      const years = yearsSince(since);
      return {
        years,
        copy: yearsCopy(years),
        month: formatMonthYear(since),
      };
    } catch {
      return null;
    }
  }, [form.since, today]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!result) return;
    const frame = window.requestAnimationFrame(() => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      resultRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "nearest",
      });
      resultHeadingRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [result]);

  const updateField = (field: DraftField, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (result) {
      setResult(null);
      setCopyState("idle");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateDraft(form);
    const firstError = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstError) {
      setResult(null);
      window.requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${firstError}"]`)
          ?.focus();
      });
      return;
    }
    const story = draftToStory(form);
    if (!story) return;
    const url = buildStoryUrl(story, window.location.href);
    setCopyState("idle");
    setResult({ story, url });
  };

  const legacyCopy = (): boolean => {
    const input = linkInputRef.current;
    if (!input) return false;
    input.focus();
    input.select();
    input.setSelectionRange(0, input.value.length);
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    }
  };

  const handleCopy = async () => {
    if (!result || copyState === "copying") return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setCopyState("copying");
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(result.url);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) copied = legacyCopy();

    if (copied) {
      setCopyState("copied");
      copyTimerRef.current = window.setTimeout(() => {
        setCopyState("idle");
        copyTimerRef.current = null;
      }, 2600);
    } else {
      setCopyState("error");
    }
  };

  const copyLabel =
    copyState === "copying"
      ? "Copying…"
      : copyState === "copied"
        ? "Copied"
        : copyState === "error"
          ? "Try again"
          : "Copy link";

  const describedBy = (field: DraftField, hasHint = false) => {
    const parts: string[] = [];
    if (errors[field]) parts.push(`${field}-error`);
    else if (hasHint) parts.push(`${field}-hint`);
    return parts.length > 0 ? parts.join(" ") : undefined;
  };

  return (
    <div className="creator-wrap">
      <form
        ref={formRef}
        className="creator"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="creator__head">
          <div>
            <p className="eyebrow">
              <SparkleIcon />
              Your story
            </p>
            <h3 className="creator__title">Tell us about the two of you.</h3>
          </div>
          <span className="creator__badge">
            <LockIcon />
            No account needed
          </span>
        </div>

        <div className="creator__row creator__row--two">
          <div className={`field${errors.from ? " has-error" : ""}`}>
            <label className="field__label" htmlFor="from-name">
              Your name
            </label>
            <input
              className="field__control"
              id="from-name"
              name="from"
              type="text"
              autoComplete="given-name"
              placeholder="Aarav"
              maxLength={LIMITS.name}
              value={form.from}
              onChange={(event) => updateField("from", event.target.value)}
              aria-invalid={errors.from ? true : undefined}
              aria-describedby={describedBy("from")}
              required
            />
            <FieldMessage id="from-error" error={errors.from} />
          </div>

          <div className={`field${errors.to ? " has-error" : ""}`}>
            <label className="field__label" htmlFor="to-name">
              Their name
            </label>
            <input
              className="field__control"
              id="to-name"
              name="to"
              type="text"
              autoComplete="off"
              placeholder="Meera"
              maxLength={LIMITS.name}
              value={form.to}
              onChange={(event) => updateField("to", event.target.value)}
              aria-invalid={errors.to ? true : undefined}
              aria-describedby={describedBy("to")}
              required
            />
            <FieldMessage id="to-error" error={errors.to} />
          </div>
        </div>

        <div className="creator__row creator__row--date">
          <div className={`field${errors.since ? " has-error" : ""}`}>
            <label className="field__label" htmlFor="since-date">
              Together since
            </label>
            <input
              className="field__control field__control--date"
              id="since-date"
              name="since"
              type="date"
              autoComplete="off"
              min="1900-01-01"
              max={today}
              value={form.since}
              onChange={(event) => updateField("since", event.target.value)}
              aria-invalid={errors.since ? true : undefined}
              aria-describedby={describedBy("since", true)}
              required
            />
            <FieldMessage
              id={errors.since ? "since-error" : "since-hint"}
              error={errors.since}
              hint="The day you count as the start of your story."
            />
          </div>

          <div className="years-readout" aria-live="polite">
            <span className="years-readout__label">Years together</span>
            {preview ? (
              <>
                <span className="years-readout__value">
                  {preview.copy.short}
                </span>
                <span className="years-readout__meta">
                  Since {preview.month}
                </span>
              </>
            ) : (
              <>
                <span className="years-readout__value years-readout__value--quiet">
                  Your years
                </span>
                <span className="years-readout__meta">
                  Filled in from your date
                </span>
              </>
            )}
          </div>
        </div>

        <div className={`field${errors.message ? " has-error" : ""}`}>
          <div className="field__labelrow">
            <label className="field__label" htmlFor="message">
              Your message
            </label>
            <span
              className={`field__counter${form.message.length > LIMITS.message * 0.9 ? " is-near" : ""}`}
              aria-hidden="true"
            >
              {form.message.length} / {LIMITS.message}
            </span>
          </div>
          <textarea
            className="field__control field__control--area"
            id="message"
            name="message"
            rows={5}
            autoComplete="off"
            placeholder="Seven years ago, you said yes to a coffee that lasted four hours…"
            maxLength={LIMITS.message}
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message", true)}
            required
          />
          <FieldMessage
            id={errors.message ? "message-error" : "message-hint"}
            error={errors.message}
            hint="A few lines from you. We’ll set them as a letter, line by line."
          />
        </div>

        <div className="creator__photos">
          <div className="creator__photos-head">
            <div>
              <p className="creator__photos-title">Five milestone frames</p>
              <p className="creator__photos-sub">
                One for every chapter of your story.
              </p>
            </div>
            <span className="creator__photos-tag">Art-filled for now</span>
          </div>
          <div className="creator__photo-row" aria-hidden="true">
            {DEFAULT_CHAPTERS.map((chapter) => (
              <span key={chapter.title} className="creator__photo">
                <PhotoArt variant={chapter.art} />
              </span>
            ))}
          </div>
          <p className="creator__photos-note">
            In this edition, each frame is hand-painted in light. Photo
            uploads aren’t included yet.
          </p>
        </div>

        {!result && (
          <button type="submit" className="btn btn--gold btn--wide creator__submit">
            <span>Create our link</span>
            <ArrowRightIcon />
          </button>
        )}

        <p className="creator__privacy">
          <LockIcon />
          <span>
            Your names, date and words travel inside the link itself — not in a
            database.
          </span>
        </p>
      </form>

      {result && (
        <div
          ref={resultRef}
          className="link-result"
          role="region"
          aria-labelledby="link-result-title"
        >
          <div className="link-result__glow" aria-hidden="true" />
          <div className="link-result__head">
            <span className="link-result__icon" aria-hidden="true">
              <CheckIcon />
            </span>
            <div>
              <p className="eyebrow">Link ready</p>
              <h3
                ref={resultHeadingRef}
                id="link-result-title"
                className="link-result__title"
                tabIndex={-1}
              >
                Your journey is sealed and ready to send.
              </h3>
            </div>
          </div>

          <p className="link-result__lead">
            A private page for {result.story.from} and {result.story.to} — it
            opens with their names, years and your words already woven in.
          </p>

          <div className="link-result__field">
            <label className="sr-only" htmlFor="share-link">
              Your anniversary link
            </label>
            <input
              ref={linkInputRef}
              id="share-link"
              className="link-result__input"
              type="text"
              readOnly
              value={result.url}
              onFocus={(event) => event.currentTarget.select()}
              spellCheck={false}
            />
            <button
              type="button"
              className={`link-result__copy${copyState === "copied" ? " is-copied" : ""}`}
              onClick={handleCopy}
              disabled={copyState === "copying"}
            >
              {copyState === "copying" ? (
                <span className="spinner" aria-hidden="true" />
              ) : copyState === "copied" ? (
                <CheckIcon />
              ) : (
                <CopyIcon />
              )}
              <span>{copyLabel}</span>
            </button>
          </div>

          <p
            className={`link-result__status${copyState === "error" ? " is-error" : ""}`}
            role={copyState === "error" ? "alert" : "status"}
          >
            {copyState === "copied" && "Link copied to your clipboard."}
            {copyState === "copying" && "Copying your link…"}
            {copyState === "error" &&
              "We couldn’t copy it automatically. Select the link above and copy it, or use WhatsApp below."}
            {copyState === "idle" &&
              "Private by design: everything you entered lives inside this link."}
          </p>

          <div className="link-result__actions">
            <a
              className="btn btn--gold"
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Preview their journey</span>
              <ExternalIcon />
            </a>
            <a
              className="btn btn--wa"
              href={whatsappShareUrl(result.story, result.url)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>Share on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
