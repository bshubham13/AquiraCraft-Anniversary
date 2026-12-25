import Link from "next/link";
import { BRAND, JOURNEY_STAGES } from "@/data/anniversary";
import { formatMonthYear, sampleStory, yearsCopy } from "@/lib/anniversary";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BrandMark,
  PlayIcon,
  SparkleIcon,
} from "@/components/Icons";
import { HeroInvitation } from "@/components/landing/HeroInvitation";
import { CreatorStudio } from "@/components/landing/CreatorStudio";
import "./landing.css";

export default function HomePage() {
  const sample = sampleStory();
  const sampleYears = yearsCopy(sample.years);
  const year = new Date().getFullYear();

  return (
    <div className="landing">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="landing__atmosphere" aria-hidden="true">
        <div className="landing__silk landing__silk--a" />
        <div className="landing__silk landing__silk--b" />
        <div className="landing__silk landing__silk--c" />
        <div className="landing__stars" />
        <div className="grain" />
      </div>

      <header className="landing__nav">
        <div className="container landing__nav-inner">
          <Link href="/" aria-label="AquiraCraft home">
            <BrandMark />
          </Link>
          <nav className="landing__links" aria-label="Primary">
            <a className="landing__link landing__link--quiet" href="#journey">
              The experience
            </a>
            <Link className="landing__link" href="/story">
              Sample journey
              <ArrowUpRightIcon />
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="landing-hero" aria-labelledby="hero-title">
          <div className="container landing-hero__grid">
            <div className="landing-hero__copy">
              <p className="eyebrow landing-hero__eyebrow">
                <SparkleIcon />
                A private anniversary experience
              </p>
              <h1 id="hero-title" className="landing-hero__title">
                Some love stories deserve more than{" "}
                <em className="em-gold">a message.</em>
              </h1>
              <p className="landing-hero__lead">
                AquiraCraft turns your names, your years and your words into
                one cinematic journey — sealed with your initials, opened by
                one person.
              </p>
              <div className="landing-hero__actions">
                <a href="#create" className="btn btn--gold">
                  Create your experience
                  <ArrowDownIcon />
                </a>
                <Link href="/story" className="btn btn--ghost">
                  <PlayIcon />
                  Preview the sample
                </Link>
              </div>
              <p className="landing-hero__note">
                <span>One link.</span>
                <span>Seven chapters.</span>
                <span>Made for one person.</span>
              </p>
            </div>

            <div className="landing-hero__visual">
              <HeroInvitation sample={sample} />
            </div>
          </div>
        </section>

        <section
          id="journey"
          className="journey-map"
          aria-labelledby="journey-title"
        >
          <div className="container">
            <header className="journey-map__head">
              <div>
                <p className="eyebrow">Inside the experience</p>
                <h2 id="journey-title" className="section-title">
                  One journey. <em className="em-gold">Seven chapters.</em>
                </h2>
              </div>
              <p className="journey-map__lead">
                From the first broken seal to the last burst of gold, every
                chapter moves you gently into the next. No rushing. Just the
                two of you, told beautifully.
              </p>
            </header>

            <ol className="journey-map__list">
              {JOURNEY_STAGES.map((stage) => (
                <li className="journey-map__item" key={stage.number}>
                  <span className="journey-map__num">{stage.number}</span>
                  <h3 className="journey-map__title">{stage.title}</h3>
                  <p className="journey-map__note">{stage.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="create" className="studio" aria-labelledby="studio-title">
          <div className="container studio__grid">
            <div className="studio__intro">
              <p className="eyebrow">
                <SparkleIcon />
                Begin yours
              </p>
              <h2 id="studio-title" className="studio__title">
                Begin with <em className="em-gold">two names.</em>
              </h2>
              <p className="studio__lead">
                Tell us who this is for, how long you’ve been writing your
                story, and what you’ve never quite said enough. We’ll turn it
                into a private link, ready to send.
              </p>

              <div className="studio__sample">
                <div className="studio__sample-orbit" aria-hidden="true" />
                <p className="eyebrow">Not ready yet?</p>
                <p className="studio__sample-title">
                  Step inside {sample.from} &amp; {sample.to}’s story first.
                </p>
                <p className="studio__sample-text">
                  The full journey, start to finish — {sampleYears.lower},
                  five painted frames, and every chapter in motion.
                </p>
                <Link href="/story" className="studio__sample-link">
                  Open the sample journey
                  <ArrowRightIcon />
                </Link>
              </div>

              <p className="studio__aside">
                No account. No app to download. Just one link to send when it
                feels right.
              </p>
            </div>

            <div className="studio__form" id="studio-form">
              <CreatorStudio />
            </div>
          </div>
        </section>
      </main>

      <footer className="landing__footer">
        <div className="container landing__footer-inner">
          <div>
            <Link href="/" aria-label="AquiraCraft home">
              <BrandMark small />
            </Link>
            <p className="landing__footer-tag">
              Cinematic anniversary experiences, made to be opened by one
              person. Sample story: {sample.from} &amp; {sample.to}, since{" "}
              {formatMonthYear(sample.since)}.
            </p>
          </div>
          <div className="landing__footer-meta">
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <span>© {year} AquiraCraft</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
