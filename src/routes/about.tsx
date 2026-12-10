import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, AboutValues, GetInvolved } from "@/components/site";
import { pageHead } from "@/lib/site-content";
import image from "@/assets/community-learning.asset.json";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About us",
      "Vibhar Group has been creating community-centered health, safety, and education awareness from Hyderabad since 2021.",
    ),
  component: About,
});
function About() {
  return (
    <main>
      <PageIntro
        eyebrow="ROOTED IN COMMUNITY, SINCE 2021"
        title="A little creativity. A greater purpose."
        text="Vibhar Group is a nonprofit organization in Hyderabad that believes awareness should be accessible to everyone."
      />
      <section className="section">
        <div className="container about-grid">
          <figure>
            <img
              src={image.url}
              width={1472}
              height={1104}
              loading="lazy"
              alt="Illustrative community education conversation"
            />
            <figcaption>
              Illustrative community scene, not a photograph of Vibhar’s activities.
            </figcaption>
          </figure>
          <div className="section-heading">
            <span className="eyebrow">WHY WE DO WHAT WE DO</span>
            <h2>
              People at the heart
              <br />
              of every story.
            </h2>
            <p>
              Since 2021, Vibhar Group has used art, audio, and video to bring awareness about
              safety, health, and education to communities and under-served institutions.
            </p>
            <p>
              We also share outbreak information, precautions, and general health awareness through
              Instagram and Facebook. We believe a clear message can start a conversation — and a
              conversation can inspire change.
            </p>
            <Link to="/contact" className="button">
              Let’s connect
            </Link>
          </div>
        </div>
      </section>
      <section className="section alerts-section">
        <div className="container">
          <AboutValues />
        </div>
      </section>
      <GetInvolved />
    </main>
  );
}
