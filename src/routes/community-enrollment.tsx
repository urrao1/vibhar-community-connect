import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { EnrollmentForm } from "@/components/enrollment-form";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/community-enrollment")({
  head: () =>
    pageHead(
      "Community enrollment",
      "Request health, safety, or education awareness support for your community or institution.",
    ),
  component: EnrollCommunity,
});
function EnrollCommunity() {
  return (
    <main>
      <PageIntro
        eyebrow="LET’S GROW TOGETHER"
        title="Bring awareness closer to home."
        text="Represent a neighborhood, community group, or under-served institution? Tell us about your community and the support you’re looking for."
      />
      <section className="section">
        <div className="container form-layout">
          <aside>
            <span className="eyebrow">COMMUNITY ENROLLMENT</span>
            <h2>
              Your community.
              <br />
              Our shared purpose.
            </h2>
            <p>Share the health, education, or safety topics that matter to your people.</p>
            <div className="side-note">
              Enrollment is a request for consideration, not a guarantee of service. Please do not
              include private medical information.
            </div>
          </aside>
          <EnrollmentForm kind="community" />
        </div>
      </section>
    </main>
  );
}
