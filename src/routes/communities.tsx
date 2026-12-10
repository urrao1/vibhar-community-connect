import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, CommunityCards, GetInvolved } from "@/components/site";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/communities")({
  head: () =>
    pageHead(
      "Communities",
      "Illustrative Hyderabad outreach areas and community enrollment with Vibhar Group.",
    ),
  component: Communities,
});
function Communities() {
  return (
    <main>
      <PageIntro
        eyebrow="AWARENESS BELONGS TO EVERYONE"
        title="Every community has a voice."
        text="We aim to connect with communities and under-served institutions across the Hyderabad region through accessible, thoughtful awareness content."
      />
      <section className="section">
        <div className="container">
          <div className="example-notice">
            The areas below are illustrative outreach examples in the Hyderabad region. They are not
            confirmed service locations, and do not describe every resident’s economic
            circumstances.
          </div>
          <CommunityCards />
          <div className="section-heading spaced">
            <h2>Bring your community into the conversation.</h2>
            <p>
              Tell us about your institution or neighborhood, and the awareness support you need.
            </p>
            <Link to="/community-enrollment" className="button">
              Enroll your community
            </Link>
          </div>
        </div>
      </section>
      <GetInvolved />
    </main>
  );
}
