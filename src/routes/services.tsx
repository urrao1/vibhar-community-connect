import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, ServiceCards, GetInvolved, AboutValues } from "@/components/site";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Our work",
      "Art, audio, and video for community health, safety, and education awareness.",
    ),
  component: Services,
});
function Services() {
  return (
    <main>
      <PageIntro
        eyebrow="CREATIVITY WITH A PURPOSE"
        title="Our work, for our communities."
        text="We create approachable content that informs, connects, and inspires. From a simple illustration to a story on screen, every medium can make a difference."
      />
      <section className="section">
        <div className="container">
          <ServiceCards />
          <div className="section-heading spaced">
            <h2>Meaningful messages. Everyday impact.</h2>
            <p>Our awareness content focuses on the things that matter most.</p>
          </div>
          <AboutValues />
        </div>
      </section>
      <GetInvolved />
    </main>
  );
}
