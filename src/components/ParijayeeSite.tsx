import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowDown, ArrowLeft, ArrowRight, Heart, Menu, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import heroImage from "@/assets/parijayee-hero.webp.asset.json";
import culturalImage from "@/assets/parijayee-cultural-evening.webp.asset.json";
import workshopImage from "@/assets/parijayee-workshop.webp.asset.json";
import creativeImage from "@/assets/parijayee-creative-work.webp.asset.json";
import {
  contactSubmissionSchema,
  volunteerSubmissionSchema,
} from "@/lib/submission-schemas";
import { submitContactForm, submitVolunteerForm } from "@/lib/submissions.functions";

const navigation = [
  { label: "About Us", id: "about" },
  { label: "Mission & Vision", id: "mission-vision" },
  { label: "Our Journey", id: "journey" },
  { label: "Programs & Events", id: "programs" },
  { label: "Gallery", id: "gallery" },
  { label: "Creative Corner", id: "creative" },
  { label: "Walk With Us", id: "walk" },
] as const;

const galleryItems = [
  {
    title: "A place to create",
    description: "A shared table, a little time, and room for every idea.",
    src: workshopImage.url,
    alt: "Adult artists creating botanical prints together around a worktable.",
  },
  {
    title: "Moving to music",
    description: "A cultural evening shaped by expression and togetherness.",
    src: culturalImage.url,
    alt: "A Bengali cultural evening with musicians, dancers and a welcoming audience.",
  },
  {
    title: "Made with care",
    description: "Illustrative handmade work, ready to be replaced with real creations.",
    src: creativeImage.url,
    alt: "Hand-painted terracotta birds, printed paper and botanical artwork arranged on a table.",
  },
] as const;

type Feedback = { tone: "success" | "error"; text: string } | null;

function readField(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
}

function FeedbackMessage({ feedback }: { feedback: Feedback }) {
  if (!feedback) return <p className="form-feedback" aria-live="polite" />;
  return (
    <p
      className="form-feedback"
      data-tone={feedback.tone}
      aria-live="polite"
      role={feedback.tone === "error" ? "alert" : "status"}
    >
      {feedback.text}
    </p>
  );
}

function ContactForm() {
  const sendContact = useServerFn(submitContactForm);
  const mutation = useMutation({ mutationFn: sendContact });
  const [feedback, setFeedback] = useState<Feedback>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const parsed = contactSubmissionSchema.safeParse({
      name: readField(formData, "name"),
      email: readField(formData, "email"),
      subject: readField(formData, "subject"),
      message: readField(formData, "message"),
      website: readField(formData, "website"),
    });

    if (!parsed.success) {
      setFeedback({
        tone: "error",
        text: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
      });
      return;
    }

    setFeedback(null);
    try {
      const result = await mutation.mutateAsync({ data: parsed.data });
      if (result.ok) {
        form.reset();
        setFeedback({ tone: "success", text: "Thank you. Your message has been received." });
      } else {
        setFeedback({ tone: "error", text: result.message });
      }
    } catch {
      setFeedback({ tone: "error", text: "Your message could not be sent. Please try again." });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <p className="section-kicker">Write to us</p>
      <div className="form-grid-two">
        <div className="field">
          <label htmlFor="contact-name">Your name *</label>
          <input id="contact-name" name="name" autoComplete="name" maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email address *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            required
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-subject">Subject *</label>
        <input id="contact-subject" name="subject" maxLength={150} required />
      </div>
      <div className="field">
        <label htmlFor="contact-message">Your message *</label>
        <textarea id="contact-message" name="message" minLength={10} maxLength={4000} required />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <FeedbackMessage feedback={feedback} />
      <button className="button-primary" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Sending…" : "Send enquiry"}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p className="form-privacy">Fields marked * are required.</p>
    </form>
  );
}

function VolunteerForm() {
  const sendVolunteer = useServerFn(submitVolunteerForm);
  const mutation = useMutation({ mutationFn: sendVolunteer });
  const [feedback, setFeedback] = useState<Feedback>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const parsed = volunteerSubmissionSchema.safeParse({
      name: readField(formData, "name"),
      email: readField(formData, "email"),
      interest: readField(formData, "interest"),
      message: readField(formData, "message"),
      website: readField(formData, "website"),
    });

    if (!parsed.success) {
      setFeedback({
        tone: "error",
        text: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
      });
      return;
    }

    setFeedback(null);
    try {
      const result = await mutation.mutateAsync({ data: parsed.data });
      if (result.ok) {
        form.reset();
        setFeedback({ tone: "success", text: "Thank you. Your interest has been received." });
      } else {
        setFeedback({ tone: "error", text: result.message });
      }
    } catch {
      setFeedback({ tone: "error", text: "Your application could not be sent. Please try again." });
    }
  }

  return (
    <form className="volunteer-form" id="volunteer-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid-two">
        <div className="field">
          <label htmlFor="volunteer-name">Your name *</label>
          <input id="volunteer-name" name="name" autoComplete="name" maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="volunteer-email">Email address *</label>
          <input
            id="volunteer-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            required
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="volunteer-interest">How would you like to help? *</label>
        <input id="volunteer-interest" name="interest" maxLength={150} required />
      </div>
      <div className="field">
        <label htmlFor="volunteer-message">A little about you *</label>
        <textarea id="volunteer-message" name="message" minLength={10} maxLength={4000} required />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="volunteer-website">Leave this field empty</label>
        <input id="volunteer-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <FeedbackMessage feedback={feedback} />
      <button className="button-primary" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Sending…" : "Volunteer with us"}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
    </form>
  );
}

function SectionIntro({
  label,
  title,
  children,
  className = "",
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`section-intro ${className}`}>
      <p className="section-kicker">{label}</p>
      <h2 className="section-heading">{title}</h2>
      {children ? <div className="section-copy">{children}</div> : null}
    </div>
  );
}

export function ParijayeeSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const activeImage = selectedIndex === null ? null : galleryItems[selectedIndex] ?? null;

  function moveGallery(delta: number) {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current + delta + galleryItems.length) % galleryItems.length;
    });
  }

  return (
    <>
      <header className="site-nav">
        <div className="page-width nav-inner">
          <a className="brand-link" href="#top" aria-label="Parijayee Pakhi home">
            <span>Parijayee</span><span>Pakhi</span>
          </a>
          <nav
            className={`nav-links${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a
                className="nav-link"
                href={`#${item.id}`}
                key={item.id}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <a className="button-primary nav-contact" href="#contact">Contact Us</a>
        </div>
      </header>

      <main>
        <section className="hero-shell" id="top" aria-labelledby="hero-title">
          <div className="hero-photo" aria-hidden="true">
            <img src={heroImage.url} alt="" fetchPriority="high" />
          </div>
          <div className="hero-content">
            <p className="hero-label">Inclusion · Creativity · Community</p>
            <h1 className="hero-wordmark" id="hero-title">
              PARIJAYEE<span>PAKHI</span>
            </h1>
          </div>
          <div className="hero-bottom">
            <p>A place to belong.<br />A space to become.</p>
            <a className="round-link" href="#about" aria-label="Explore Parijayee Pakhi">
              <ArrowDown size={20} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="section-pad about-section" id="about" aria-labelledby="about-title">
          <div className="page-width about-grid">
            <div className="about-copy">
              <p className="section-kicker">About us</p>
              <h2 className="section-heading" id="about-title">A community with room for everyone.</h2>
              <p className="section-copy">
                Parijayee Pakhi is dedicated to supporting specially abled people as they explore
                their creativity, build confidence and take part in community life. We believe
                everyone deserves the space to express themselves, grow at their own pace and be
                valued for what they bring.
              </p>
              <div className="about-values" aria-label="Our values">
                <span className="value-pill">Belonging</span>
                <span className="value-pill">Self-expression</span>
                <span className="value-pill">Independence</span>
                <span className="value-pill">Togetherness</span>
              </div>
            </div>
            <figure className="image-frame about-image">
              <img
                src={heroImage.url}
                alt="Illustrative image of an inclusive group of adults making art together."
                loading="lazy"
                decoding="async"
              />
              <figcaption className="about-note">
                Illustrative image for this first draft — not a photograph of Parijayee Pakhi
                participants.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section-pad mission-section" id="mission-vision" aria-labelledby="mission-title">
          <div className="page-width">
            <SectionIntro label="What guides us" title="Mission & vision" className="mission-intro">
              An inclusive community begins when people are seen, heard and invited to shape what
              happens next.
            </SectionIntro>
            <div className="mission-grid">
              <article className="mission-card">
                <span className="card-index" aria-hidden="true">01</span>
                <h3 id="mission-title">Our mission</h3>
                <p>
                  To support specially abled people with welcoming opportunities for creativity,
                  self-expression, growing independence and meaningful participation.
                </p>
              </article>
              <article className="mission-card">
                <span className="card-index" aria-hidden="true">02</span>
                <h3>Our vision</h3>
                <p>
                  A more connected community where every person can contribute, be celebrated and
                  feel confident in the life they choose.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section-pad journey-section" id="journey" aria-labelledby="journey-title">
          <div className="page-width">
            <SectionIntro label="Our journey" title="A path made together" className="journey-intro">
              Every community story is shaped by the people who bring it to life. This is a
              values-led introduction, ready to grow with Parijayee Pakhi’s real milestones.
            </SectionIntro>
            <div className="timeline" id="journey-title">
              <article className="timeline-item">
                <span className="card-index" aria-hidden="true">01</span>
                <h3>Begin with belonging</h3>
                <p>Listen first. Make space for each person’s voice, pace and perspective.</p>
              </article>
              <article className="timeline-item">
                <span className="card-index" aria-hidden="true">02</span>
                <h3>Make room to create</h3>
                <p>Bring ideas to life through art, performance, workshops and shared learning.</p>
              </article>
              <article className="timeline-item">
                <span className="card-index" aria-hidden="true">03</span>
                <h3>Grow in community</h3>
                <p>Share what people make and do, and invite the wider community to take part.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section-pad programs-section" id="programs" aria-labelledby="programs-title">
          <div className="page-width">
            <SectionIntro label="Programs & events" title="Many ways to come together" className="program-intro">
              From making and performing to caring for one another, each gathering can open a new
              door to connection.
            </SectionIntro>
            <div className="program-grid" id="programs-title">
              <article className="program-card">
                <div className="program-card-image image-frame">
                  <img src={culturalImage.url} alt="Illustrative scene from an inclusive cultural evening." loading="lazy" decoding="async" />
                </div>
                <div className="program-card-copy">
                  <p className="section-kicker">Culture & connection</p>
                  <h3>Celebrate together</h3>
                  <p>Cultural programs and performances that make room for expression, joy and shared memories.</p>
                </div>
              </article>
              <article className="program-card">
                <div className="program-card-image image-frame">
                  <img src={workshopImage.url} alt="Illustrative scene of a creative workshop around a shared table." loading="lazy" decoding="async" />
                </div>
                <div className="program-card-copy">
                  <p className="section-kicker">Learn & make</p>
                  <h3>Try something new</h3>
                  <p>Creative sessions and workshops where ideas, skills and confidence can take shape.</p>
                </div>
              </article>
              <article className="program-card">
                <div className="program-card-image image-frame">
                  <img src={creativeImage.url} alt="Illustrative handmade artwork and painted birds." loading="lazy" decoding="async" />
                </div>
                <div className="program-card-copy">
                  <p className="section-kicker">Care & community</p>
                  <h3>Show up for one another</h3>
                  <p>Donation camps, awareness activities and community initiatives rooted in care.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section-pad gallery-section" id="gallery" aria-labelledby="gallery-title">
          <div className="page-width">
            <SectionIntro label="Gallery" title="Moments that bring us closer" className="gallery-intro">
              A visual home for gatherings, performances, workshops and the work people create.
            </SectionIntro>
            <div className="gallery-grid" id="gallery-title">
              {galleryItems.map((item, index) => (
                <figure className="gallery-card" key={item.title}>
                  <button
                    className="gallery-trigger"
                    type="button"
                    aria-label={`View image: ${item.title}`}
                    onClick={() => setSelectedIndex(index)}
                  >
                    <div className="gallery-image image-frame">
                      <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                    </div>
                    <figcaption className="gallery-card-copy">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </figcaption>
                  </button>
                </figure>
              ))}
            </div>
            <p className="illustration-note">
              These are AI-generated illustrations for the website draft, not archival event
              photos or images of real participants.
            </p>
          </div>
        </section>

        <section className="section-pad creative-section" id="creative" aria-labelledby="creative-title">
          <div className="page-width creative-grid">
            <figure className="image-frame creative-image">
              <img
                src={creativeImage.url}
                alt="Illustrative arrangement of handmade terracotta birds and botanical paper art."
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="creative-copy">
              <p className="section-kicker">Creative corner</p>
              <h2 className="section-heading" id="creative-title">Made with imagination. Shared with pride.</h2>
              <p className="section-copy">
                A showcase for artwork, handmade pieces and the individual ideas behind them.
                Each creator’s work deserves to be met on its own terms — with care, curiosity and
                fair value.
              </p>
              <div className="creative-details">
                <p><strong>Creator stories</strong><span>Shared only with each person’s consent.</span></p>
                <p><strong>Availability</strong><span>Ask about real work and current availability.</span></p>
                <p><strong>Pricing</strong><span>Details can be shared by enquiry.</span></p>
              </div>
              <a className="button-primary" href="#contact">
                Enquire about creative work <ArrowRight size={16} aria-hidden="true" />
              </a>
              <p className="illustration-note">
                The artwork shown is illustrative. Real creations and creator credits can be added
                with permission.
              </p>
            </div>
          </div>
        </section>

        <section className="section-pad walk-section" id="walk" aria-labelledby="walk-title">
          <div className="page-width">
            <SectionIntro label="Walk with us" title="There’s a place for you here" className="walk-intro">
              Be part of a community that values creativity, confidence and showing up for one another.
            </SectionIntro>
            <div className="participation-grid" id="walk-title">
              <article className="participation-card donate-card">
                <Heart size={25} aria-hidden="true" className="participation-icon" />
                <p className="section-kicker">Donate · Support our cause</p>
                <h3>Help good work continue.</h3>
                <p>
                  Contributions can help sustain programs, creative opportunities and community
                  initiatives. We can share ways to give once the organization’s official details
                  are confirmed.
                </p>
                <a className="button-primary" href="#contact">
                  Ask how to give <ArrowRight size={16} aria-hidden="true" />
                </a>
                <p className="contribution-note">
                  Secure payment options are not connected yet. No payment is collected on this page.
                </p>
              </article>
              <article className="participation-card volunteer-card">
                <p className="section-kicker">Volunteer · Be part of the journey</p>
                <h3>Bring what you can.</h3>
                <p>Share your time, skills, ideas or a welcoming presence at a future gathering.</p>
                <VolunteerForm />
              </article>
            </div>
          </div>
        </section>

        <section className="section-pad contact-section" id="contact" aria-labelledby="contact-title">
          <div className="page-width">
            <SectionIntro label="Contact us" title="Let’s start a conversation" className="contact-intro">
              Send a note, ask a question or tell us how you would like to be involved.
            </SectionIntro>
            <div className="contact-grid">
              <div className="contact-details">
                <div className="contact-detail-card">
                  <h3>Address</h3>
                  <p>Official address to be added when confirmed.</p>
                </div>
                <div className="contact-detail-card">
                  <h3>Phone & email</h3>
                  <p>Public contact details to be added when confirmed.</p>
                </div>
                <div className="contact-detail-card">
                  <h3>Social</h3>
                  <p>Official profile links to be added when confirmed.</p>
                </div>
                <div className="map-pending" aria-label="Map location awaiting the official address">
                  <h3>Find us</h3>
                  <p>A map will appear here once the organization’s location is confirmed.</p>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-width footer-main">
          <div className="footer-brand">
            <a className="brand-link" href="#top" aria-label="Parijayee Pakhi, back to top">
              <span>Parijayee</span><span>Pakhi</span>
            </a>
            <p>Inclusion, creativity and community — moving forward together.</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {navigation.map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}
            <a href="#contact">Contact Us</a>
          </nav>
        </div>
        <div className="page-width footer-bottom">
          <span>© {new Date().getUTCFullYear()} Parijayee Pakhi</span>
          <a href="#top">Back to top <ArrowDown size={13} aria-hidden="true" className="back-to-top-icon" /></a>
        </div>
      </footer>

      <Dialog
        open={activeImage !== null}
        onOpenChange={(open) => { if (!open) setSelectedIndex(null); }}
      >
        {activeImage ? (
          <DialogContent className="lightbox-content">
            <DialogTitle className="sr-only">{activeImage.title}</DialogTitle>
            <DialogDescription className="sr-only">{activeImage.description}</DialogDescription>
            <img src={activeImage.src} alt={activeImage.alt} />
            <div className="lightbox-caption">
              <p>{activeImage.title}</p>
              <div className="lightbox-controls">
                <button type="button" aria-label="Previous gallery image" onClick={() => moveGallery(-1)}>
                  <ArrowLeft size={17} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next gallery image" onClick={() => moveGallery(1)}>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}