import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Sprout,
  HeartHandshake,
  MapPin,
  Palette,
  AudioLines,
  Video,
  ShieldCheck,
  Menu,
  X,
  Mail,
  Instagram,
  Facebook,
  Sparkles,
  UsersRound,
  Heart,
  BookOpen,
  Info,
  Pause,
  Play,
} from "lucide-react";
import { address, alerts, services } from "@/lib/site-content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <>
      <div className="top-bar">
        <span>Rooted in Hyderabad. Growing together since 2021.</span>
        <span className="top-location">
          <MapPin size={12} />
          Hyderabad, Telangana
        </span>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link
            to="/"
            className="brand"
            aria-label="Vibhar Group home"
            onClick={() => setOpen(false)}
          >
            <span className="brand-mark">
              <Sprout size={28} />
            </span>
            <span>
              vibhar<span className="brand-sub">GROUP</span>
            </span>
          </Link>
          <nav className={open ? "navigation is-open" : "navigation"} aria-label="Main navigation">
            <Link to="/about" onClick={() => setOpen(false)}>
              About us
            </Link>
            <Link to="/services" onClick={() => setOpen(false)}>
              Our work
            </Link>
            <Link to="/communities" onClick={() => setOpen(false)}>
              Communities
            </Link>
            <Link to="/alerts" onClick={() => setOpen(false)}>
              Health alerts
            </Link>
            <Link to="/contact" onClick={() => setOpen(false)}>
              Contact
            </Link>
            <Link to="/join" className="button small" onClick={() => setOpen(false)}>
              Get involved
              <ArrowUpRight size={16} />
            </Link>
          </nav>
          <button
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            disabled={!ready}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark">
              <Sprout size={26} />
            </span>
            <span>
              vibhar<span className="brand-sub">GROUP</span>
            </span>
          </Link>
          <p>
            Creativity with a purpose.
            <br />
            Awareness for everyone.
          </p>
          <div className="socials">
            <span>
              <Instagram size={18} />
              Instagram
            </span>
            <span>
              <Facebook size={18} />
              Facebook
            </span>
          </div>
          <small>Official profile links coming soon.</small>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About Vibhar</Link>
          <Link to="/services">Our services</Link>
          <Link to="/communities">Our communities</Link>
          <Link to="/alerts">Health awareness</Link>
        </div>
        <div>
          <h3>Be part of the change</h3>
          <Link to="/join">Become a member</Link>
          <Link to="/community-enrollment">Enroll your community</Link>
          <Link to="/contact">Get in touch</Link>
        </div>
        <div>
          <h3>Find us</h3>
          <p>{address}</p>
          <a href="mailto:support@vibhargroup.org">support@vibhargroup.org</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Vibhar Group. All rights reserved.</span>
        <span>
          Made for people. Powered by purpose.
          <Heart size={12} />
        </span>
      </div>
    </footer>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <article className={`service-card ${service.color}`} key={service.number}>
          <div className="card-top">
            <span className="service-icon">
              {service.icon === "art" ? (
                <Palette size={28} />
              ) : service.icon === "audio" ? (
                <AudioLines size={28} />
              ) : (
                <Video size={28} />
              )}
            </span>
            <span className="card-number">{service.number}</span>
          </div>
          <span className="mini-label">{service.tag}</span>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <Link to="/contact" className="text-link">
            Let’s create together
            <ArrowUpRight size={17} />
          </Link>
        </article>
      ))}
    </div>
  );
}
function useHealthUpdatesPlayback() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const stopForReducedMotion = () => {
      if (preference.matches) setPlaying(false);
    };
    preference.addEventListener("change", stopForReducedMotion);
    return () => preference.removeEventListener("change", stopForReducedMotion);
  }, []);
  return { playing, setPlaying };
}

function HealthTicker({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <section className="health-ticker" aria-label="Scrolling health awareness updates">
      <div className="health-ticker-heading">
        <span>
          <ShieldCheck size={17} />
          HEALTH AWARENESS UPDATES
        </span>
        <button type="button" onClick={onToggle}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
          {playing ? "Pause health updates" : "Play health updates"}
        </button>
      </div>
      <div className="health-ticker-window">
        <div
          className="health-ticker-track"
          data-testid="health-ticker-track"
          data-playing={playing}
          style={{ animationPlayState: playing ? "running" : "paused" }}
        >
          <div className="health-ticker-group">
            {alerts.map((alert) => (
              <span className="health-ticker-item" key={alert.title}>
                <span className="health-ticker-dot" />
                <strong>{alert.title}</strong>
                <span>{alert.text}</span>
              </span>
            ))}
          </div>
          <div className="health-ticker-group" aria-hidden="true">
            {alerts.map((alert) => (
              <span className="health-ticker-item" key={alert.title}>
                <span className="health-ticker-dot" />
                <strong>{alert.title}</strong>
                <span>{alert.text}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="health-ticker-note">
        Sample educational alerts · <Link to="/alerts">Health alerts and official sources</Link> for
        current advice.
      </p>
    </section>
  );
}

export function HealthUpdatesScroll() {
  const { playing, setPlaying } = useHealthUpdatesPlayback();
  return <HealthTicker playing={playing} onToggle={() => setPlaying((value) => !value)} />;
}

export function AlertCards({ showTicker = true }: { showTicker?: boolean }) {
  const scroll = useRef<HTMLDivElement>(null);
  const { playing, setPlaying } = useHealthUpdatesPlayback();
  return (
    <>
      <div className="alerts-heading">
        <SectionHeading
          eyebrow="A LITTLE AWARENESS GOES A LONG WAY"
          title="Stay aware. Stay well."
          text="Simple, reliable guidance for healthier communities."
        />
        <div className="scroll-controls">
          <button
            aria-label="Previous health alerts"
            onClick={() => {
              setPlaying(false);
              scroll.current?.scrollBy({ left: -370, behavior: "smooth" });
            }}
          >
            <ArrowLeft size={19} />
          </button>
          <button
            aria-label="Next health alerts"
            onClick={() => {
              setPlaying(false);
              scroll.current?.scrollBy({ left: 370, behavior: "smooth" });
            }}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
      {showTicker && (
        <HealthTicker playing={playing} onToggle={() => setPlaying((value) => !value)} />
      )}
      <div className="alert-grid" ref={scroll}>
        {alerts.map((alert) => (
          <article key={alert.title} className="alert-card">
            <div className={`alert-icon ${alert.tone}`}>
              <ShieldCheck size={23} />
            </div>
            <span className="mini-label">{alert.label}</span>
            <h3>{alert.title}</h3>
            <p>{alert.text}</p>
            <a href={alert.url} target="_blank" rel="noreferrer" className="text-link">
              {alert.source}
              <ArrowUpRight size={15} />
            </a>
          </article>
        ))}
      </div>
      <p className="health-note">
        <Info size={15} />
        Educational guidance, not a live outbreak report or medical advice. For symptoms, contact a
        qualified healthcare professional.
      </p>
    </>
  );
}
export function CommunityCards() {
  return (
    <div className="community-grid">
      {["Borabanda", "Rasoolpura", "Bholakpur", "Singareni Colony", "Addagutta", "Moulali"].map(
        (name, i) => (
          <article className="community-card" key={name}>
            <span
              className={`community-symbol ${i % 3 === 0 ? "sage" : i % 3 === 1 ? "peach" : "lavender"}`}
            >
              <UsersRound size={23} />
            </span>
            <div>
              <h3>{name}</h3>
              <p>Hyderabad, Telangana</p>
            </div>
            <span className="example-label">Illustrative</span>
          </article>
        ),
      )}
    </div>
  );
}
export function GetInvolved() {
  return (
    <section className="involved-section">
      <div className="container involved-inner">
        <div>
          <span className="eyebrow">THERE’S A PLACE FOR YOU HERE</span>
          <h2>
            Good things happen
            <br />
            when we come together.
          </h2>
          <p>
            A little time. A creative idea. A community to connect.
            <br />
            Your contribution can make a difference.
          </p>
        </div>
        <div className="involved-actions">
          <Link to="/join" className="button">
            Become a member
            <ArrowUpRight size={18} />
          </Link>
          <Link to="/community-enrollment" className="button secondary">
            Enroll your community
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <HeartHandshake className="involved-art" size={190} strokeWidth={0.8} />
      </div>
    </section>
  );
}
export function PageIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
export function AboutValues() {
  return (
    <div className="values-grid">
      {[
        {
          icon: Heart,
          title: "Health",
          text: "Making health information approachable, reliable, and useful.",
        },
        {
          icon: ShieldCheck,
          title: "Safety",
          text: "Helping people recognize risks and make informed choices.",
        },
        {
          icon: BookOpen,
          title: "Education",
          text: "Opening conversations and creating opportunities to learn.",
        },
      ].map((item) => (
        <div key={item.title}>
          <item.icon size={28} />
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
export { ArrowUpRight, Sparkles, MapPin, Mail };
