import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  HeartHandshake,
  Sprout,
  ShieldCheck,
  BookOpen,
  Heart,
  MapPin,
} from "lucide-react";
import {
  SectionHeading,
  ServiceCards,
  AlertCards,
  HealthUpdatesScroll,
  CommunityCards,
  GetInvolved,
} from "@/components/site";
import { pageHead } from "@/lib/site-content";
import communityImage from "@/assets/community-learning.asset.json";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Awareness that brings us together",
      "Vibhar Group creates art, audio, and video to connect communities with health, safety, and education awareness. Hyderabad, since 2021.",
    ),
    meta: [
      ...pageHead(
        "Awareness that brings us together",
        "Community-centered awareness through art, audio, and video. Hyderabad, since 2021.",
      ).meta,
      { property: "og:image", content: communityImage.url },
      { name: "twitter:image", content: communityImage.url },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <main>
      <div className="home-health-scroll">
        <div className="container">
          <HealthUpdatesScroll />
        </div>
      </div>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-pill">
              <span />
              CREATIVITY. COMMUNITY. CARE.
            </span>
            <h1>
              Awareness that
              <br />
              brings us <em>together.</em>
            </h1>
            <p>
              We turn art, audio, and video into meaningful conversations about health, safety, and
              education — for communities that deserve to be heard.
            </p>
            <div className="hero-actions">
              <Link to="/join" className="button">
                Be part of the change
                <ArrowUpRight size={18} />
              </Link>
              <Link to="/services" className="text-link">
                Explore our work
                <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="hero-footnote">
              <span className="tiny-sprout">
                <Sprout size={22} />
              </span>
              <span>
                Community-first. Purpose-led.
                <br />
                <strong>Making a difference since 2021.</strong>
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="image-decoration" />
            <figure>
              <img
                src={communityImage.url}
                width={1472}
                height={1104}
                fetchPriority="high"
                alt="Illustrative community gathering with a volunteer sharing a health awareness booklet"
              />
              <figcaption>Illustrative community scene</figcaption>
            </figure>
            <div className="image-badge">
              <span>
                <HeartHandshake size={25} />
              </span>
              <div>
                Small conversations.
                <br />
                <strong>Meaningful change.</strong>
              </div>
            </div>
            <span className="visual-spark">✳</span>
          </div>
        </div>
      </section>
      <div className="mission-strip">
        <div className="container">
          <span>
            <Heart size={19} />
            Healthier communities
          </span>
          <span>
            <ShieldCheck size={19} />
            Safer everyday lives
          </span>
          <span>
            <BookOpen size={19} />
            Education for all
          </span>
          <span>
            <MapPin size={19} />
            Rooted in Hyderabad
          </span>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="OUR WORK, OUR PURPOSE"
              title="Creativity that cares."
              text="Different mediums. One mission: making awareness accessible to everyone."
            />
            <Link to="/services" className="text-link">
              Discover our services
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <ServiceCards />
        </div>
      </section>
      <section className="section alerts-section" aria-label="Health alerts">
        <div className="container">
          <AlertCards showTicker={false} />
        </div>
      </section>
      <section className="section communities-section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="CLOSER TO HOME"
              title="Every community matters."
              text="Connecting with people across Hyderabad, one conversation at a time."
            />
            <Link className="text-link" to="/communities">
              Explore communities
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="example-notice">
            Illustrative outreach areas — these are examples, not a verified list of communities
            currently served.
          </div>
          <CommunityCards />
        </div>
      </section>
      <GetInvolved />
    </main>
  );
}
