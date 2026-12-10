import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { EnrollmentForm } from "@/components/enrollment-form";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/join")({
  head: () =>
    pageHead(
      "Become a member",
      "Share your interests and apply to contribute to Vibhar Group’s community awareness work.",
    ),
  component: Join,
});
function Join() {
  return (
    <main>
      <PageIntro
        eyebrow="YOUR TIME. YOUR TALENT. YOUR IMPACT."
        title="Be part of something meaningful."
        text="Whether you’re a creative thinker, a storyteller, or someone who cares about your community, there’s a place to contribute. Share your interests with us."
      />
      <section className="section">
        <div className="container form-layout">
          <aside>
            <span className="eyebrow">MEMBERSHIP ENROLLMENT</span>
            <h2>
              Small contributions.
              <br />
              Lasting connections.
            </h2>
            <p>
              Help make awareness more accessible through health education, community safety, and
              creative media.
            </p>
            <div className="side-note">
              This is an expression of interest. Vibhar Group will review your request.
            </div>
          </aside>
          <EnrollmentForm kind="membership" />
        </div>
      </section>
    </main>
  );
}
