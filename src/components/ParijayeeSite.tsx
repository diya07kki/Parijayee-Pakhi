import { useEffect, useRef, useState } from "react";
import { ArrowDown, ChevronDown, Heart, Menu, Sun, X } from "lucide-react";
import heroImage from "@/assets/parijayee-hero.webp.asset.json";
import culturalImage from "@/assets/parijayee-cultural-evening.webp.asset.json";
import workshopImage from "@/assets/parijayee-workshop.webp.asset.json";
import creativeImage from "@/assets/parijayee-creative-work.webp.asset.json";
import "./ParijayeeSite.css";

const topNavigation = [
  { label: "About Us", href: "#homepage" },
  { label: "Mission & Vision", href: "#mission-vision" },
  { label: "Gallery", href: "#programmes-events" },
] as const;

const programNavigation = [
  { label: "Programmes & Events", href: "#programmes-events" },
  { label: "Workshops & Camps", href: "#workshops-camps" },
  { label: "Empowerment & Opportunities", href: "#empowerment-opportunities" },
] as const;

const activityGroups = {
  programmes: [
    "Cultural programmes and performances",
    "Festivals and special-day celebrations",
    "Community gatherings",
    "Awareness programmes",
    "Social and community outreach",
  ],
  workshops: [
    "Art and craft workshops",
    "Creative expression sessions",
    "Handmade product-making activities",
    "Hands-on learning activities",
    "Donation, health or welfare camps, where applicable",
  ],
  opportunities: [
    "Vocational training and practical skill development",
    "Employment opportunities",
    "Financial support for computing courses",
    "Sponsorship for other educational or professional courses",
  ],
} as const;

function SectionMarker({ children }: { children: string }) {
  return (
    <p className="section-marker">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

function IllustrationFigure({
  src,
  alt,
  className = "",
  width = 1400,
  height = 1000,
}: {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className={`illustration-figure ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" width={width} height={height} />
      <figcaption>Illustrative image</figcaption>
    </figure>
  );
}

function ActivityList({ items }: { items: readonly string[] }) {
  return (
    <ul className="activity-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProgramFeature({
  id,
  marker,
  title,
  description,
  activities,
  image,
  secondaryImage,
  variant,
}: {
  id: string;
  marker: string;
  title: string;
  description: string;
  activities: readonly string[];
  image: { src: string; alt: string };
  secondaryImage?: { src: string; alt: string };
  variant: "festival" | "workshop" | "opportunity";
}) {
  return (
    <article
      className={`program-feature program-feature--${variant}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="program-feature-media">
        <IllustrationFigure src={image.src} alt={image.alt} className="program-main-image" />
        {secondaryImage ? (
          <IllustrationFigure
            src={secondaryImage.src}
            alt={secondaryImage.alt}
            className="program-secondary-image"
            width={1000}
            height={1200}
          />
        ) : null}
      </div>
      <div className="program-feature-copy">
        <SectionMarker>{marker}</SectionMarker>
        <h3 id={`${id}-title`}>{title}</h3>
        <p className="program-description">{description}</p>
        <ActivityList items={activities} />
      </div>
    </article>
  );
}

export function ParijayeeSite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [programsMenuOpen, setProgramsMenuOpen] = useState(false);
  const [contactNoticeOpen, setContactNoticeOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const programsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen && !programsMenuOpen) return;

    function closeOutside(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (mobileMenuOpen && !headerRef.current?.contains(target)) setMobileMenuOpen(false);
      if (programsMenuOpen && !programsRef.current?.contains(target)) setProgramsMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [mobileMenuOpen, programsMenuOpen]);

  function closeNavigation() {
    setMobileMenuOpen(false);
    setProgramsMenuOpen(false);
  }

  function handleContactClick() {
    closeNavigation();
    setContactNoticeOpen(true);
  }

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <div className="nav-top-row">
          <div className="nav-inner nav-top-inner">
            <a className="top-wordmark" href="#homepage" onClick={closeNavigation}>
              PARIJAYEE PAKHI
            </a>
            <nav className="nav-top-links" aria-label="About Parijayee Pakhi">
              {topNavigation.map((item) => (
                <a key={item.label} href={item.href} onClick={closeNavigation}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="nav-main-row">
          <div className="nav-inner nav-main-inner">
            <a className="brand-lockup" href="#homepage" aria-label="Parijayee Pakhi home" onClick={closeNavigation}>
              <span className="logo-placeholder" aria-label="Official organisation logo to be supplied">
                Org<br />Logo
              </span>
              <span className="brand-name">Parijayee Pakhi</span>
            </a>

            <button
              className="menu-toggle"
              type="button"
              aria-controls="main-navigation"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>

            <nav
              className={`nav-main-links${mobileMenuOpen ? " is-open" : ""}`}
              id="main-navigation"
              aria-label="Main navigation"
            >
              <div className="mobile-top-links">
                {topNavigation.map((item) => (
                  <a key={item.label} href={item.href} onClick={closeNavigation}>
                    {item.label}
                  </a>
                ))}
              </div>
              <a className="nav-main-link" href="#journey" onClick={closeNavigation}>Our Journey</a>
              <div
                className={`programs-nav-item${programsMenuOpen ? " is-open" : ""}`}
                ref={programsRef}
                onMouseEnter={() => setProgramsMenuOpen(true)}
                onMouseLeave={() => setProgramsMenuOpen(false)}
                onFocus={() => setProgramsMenuOpen(true)}
                onBlur={(event) => {
                  const target = event.relatedTarget;
                  if (!(target instanceof Node) || !event.currentTarget.contains(target)) {
                    setProgramsMenuOpen(false);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setProgramsMenuOpen(false);
                }}
              >
                <button
                  className="nav-main-link programs-trigger"
                  type="button"
                  aria-expanded={programsMenuOpen}
                  aria-controls="programs-dropdown"
                  onClick={() => setProgramsMenuOpen((open) => !open)}
                >
                  Programs &amp; Events <ChevronDown size={15} aria-hidden="true" />
                </button>
                <ul className="programs-dropdown" id="programs-dropdown">
                  {programNavigation.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} onClick={closeNavigation}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <a className="nav-main-link" href="#workshops-camps" onClick={closeNavigation}>Creative Corner</a>
              <a className="nav-main-link" href="#empowerment-opportunities" onClick={closeNavigation}>Walk With Us</a>
              <button className="nav-main-link contact-nav-link" type="button" onClick={handleContactClick}>
                Contact Us
              </button>
            </nav>
          </div>
        </div>
        {contactNoticeOpen ? (
          <div className="nav-status">
            <p role="status">Public contact details will be added when the organisation confirms them.</p>
            <button type="button" aria-label="Dismiss contact details note" onClick={() => setContactNoticeOpen(false)}>
              Dismiss
            </button>
          </div>
        ) : null}
      </header>

      <main>
        <section className="hero-section" id="homepage" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src={heroImage.url}
            alt="Illustrative scene of an inclusive creative workshop; not a photograph of Parijayee Pakhi participants."
            fetchPriority="high"
            width={1600}
            height={1100}
          />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-eyebrow">Inclusion · Creativity · Community</p>
              <h1 id="hero-title">A place to belong.<br />A space to become.</h1>
              <p className="hero-motto">
                Together, we create opportunities for expression, growth and independence.
              </p>
            </div>
            <div className="hero-bottomline">
              <span className="hero-image-note">Illustrative image · not a photograph of participants</span>
              <a className="hero-scroll-link" href="#mission-vision" aria-label="Explore our mission and vision">
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="mission-section" id="mission-vision" aria-labelledby="mission-title">
          <div className="section-wrap mission-wrap">
            <div className="mission-panel">
              <SectionMarker>02 / MISSION &amp; VISION</SectionMarker>
              <h2 id="mission-title">What guides us</h2>
              <div className="mission-cards">
                <article className="mission-card">
                  <span className="mission-icon"><Heart size={17} aria-hidden="true" /></span>
                  <h3>Our mission</h3>
                  <p>
                    Support people with disabilities through creative activities and cultural programmes where they can express themselves, build confidence, and practise skills for greater independence.
                  </p>
                </article>
                <article className="mission-card">
                  <span className="mission-icon"><Sun size={18} aria-hidden="true" /></span>
                  <h3>Our vision</h3>
                  <p>
                    A community where people of all abilities can take part in public life, make choices about their own lives, and have their work recognized on its merits.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="journey-section" id="journey" aria-labelledby="journey-title">
          <div className="section-wrap journey-wrap">
            <div className="journey-heading">
              <div className="journey-copy">
                <SectionMarker>03 / OUR JOURNEY</SectionMarker>
                <h2 id="journey-title">A story shaped<br />together.</h2>
              </div>
              <div className="journey-intro">
                <p>
                  Parijayee Pakhi began in <span className="editable-placeholder">[add founding year]</span>, when <span className="editable-placeholder">[add the names of the people who initiated it]</span> came together around a shared belief: every person deserves room to create, choose and belong.
                </p>
                <p className="journey-note">The founding details and milestones are placeholders until the organisation confirms its story.</p>
              </div>
            </div>

            <div className="journey-chapters" aria-label="Themes that shape Parijayee Pakhi's journey">
              <article className="journey-chapter">
                <span className="journey-chapter-number">01 <span>—</span> A shared belief</span>
                <div className="journey-chapter-image">
                  <IllustrationFigure
                    src={culturalImage.url}
                    alt="Illustration of a community cultural evening with music and performance."
                    className="journey-story-image"
                  />
                </div>
                <div className="journey-chapter-copy">
                  <h3>Room to belong</h3>
                  <p>Every person deserves space to create, make choices and be part of community life.</p>
                </div>
              </article>

              <article className="journey-chapter journey-chapter--raised">
                <span className="journey-chapter-number">02 <span>—</span> Creative expression</span>
                <div className="journey-chapter-image">
                  <IllustrationFigure
                    src={workshopImage.url}
                    alt="Illustration of people sharing a creative workshop around a table."
                    className="journey-story-image"
                  />
                </div>
                <div className="journey-chapter-copy">
                  <h3>Space to make</h3>
                  <p>Creative activities and cultural programmes bring people together to explore and express themselves.</p>
                </div>
              </article>

              <article className="journey-chapter">
                <span className="journey-chapter-number">03 <span>—</span> Possibilities ahead</span>
                <div className="journey-chapter-image">
                  <IllustrationFigure
                    src={creativeImage.url}
                    alt="Illustration of handmade art and painted terracotta birds."
                    className="journey-story-image"
                  />
                </div>
                <div className="journey-chapter-copy">
                  <h3>Skills for independence</h3>
                  <p>Practical learning can help open pathways to greater independence and meaningful work.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="programs-section" id="programs" aria-labelledby="programs-title">
          <div className="programs-intro section-wrap">
            <SectionMarker>04 / PROGRAMS &amp; EVENTS</SectionMarker>
            <h2 id="programs-title">Many ways to take part.</h2>
            <p>Creative experiences, shared celebrations and practical opportunities—growing from what the community values.</p>
            <p className="image-disclaimer">Images on this page are temporary illustrations, not photographs of Parijayee Pakhi participants or actual events.</p>
          </div>

          <ProgramFeature
            id="programmes-events"
            marker="04A / PROGRAMMES & EVENTS"
            title="Culture, celebration & community"
            description="Gatherings make space for expression, shared traditions and a stronger sense of connection."
            activities={activityGroups.programmes}
            image={{
              src: culturalImage.url,
              alt: "Illustration of a cultural evening with performers and a welcoming audience.",
            }}
            variant="festival"
          />
          <ProgramFeature
            id="workshops-camps"
            marker="04B / WORKSHOPS & CAMPS"
            title="Make, learn and explore"
            description="Hands-on sessions offer room to experiment, practise skills and bring personal ideas to life."
            activities={activityGroups.workshops}
            image={{
              src: workshopImage.url,
              alt: "Illustration of people creating art together at a shared workshop table.",
            }}
            secondaryImage={{
              src: creativeImage.url,
              alt: "Illustration of handmade craft, painted birds and creative work.",
            }}
            variant="workshop"
          />
          <ProgramFeature
            id="empowerment-opportunities"
            marker="04C / EMPOWERMENT & OPPORTUNITIES"
            title="Skills for a fuller future"
            description="Practical learning and education support can open pathways to greater independence and meaningful work."
            activities={activityGroups.opportunities}
            image={{
              src: creativeImage.url,
              alt: "Illustration of handmade products and art created through practical skills.",
            }}
            secondaryImage={{
              src: workshopImage.url,
              alt: "Illustration of a hands-on learning session in a welcoming studio.",
            }}
            variant="opportunity"
          />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>PARIJAYEE PAKHI <span>·</span> Inclusion, creativity and community</p>
          <a href="#homepage" onClick={closeNavigation}>Back to top <ArrowDown size={14} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}