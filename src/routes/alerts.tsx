import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, AlertCards } from "@/components/site";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/alerts")({
  head: () =>
    pageHead(
      "Health awareness",
      "Educational health guidance on Nipah, dengue prevention, and reliable information, linked to WHO sources.",
    ),
  component: Alerts,
});
function Alerts() {
  return (
    <main>
      <PageIntro
        eyebrow="INFORMATION YOU CAN TRUST"
        title="Awareness is a form of care."
        text="Explore sample health awareness topics and follow the linked official sources for current advice. These cards do not indicate an active outbreak in Hyderabad."
      />
      <section className="section">
        <div className="container">
          <AlertCards />
        </div>
      </section>
    </main>
  );
}
