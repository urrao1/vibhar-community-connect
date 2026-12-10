import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Mail } from "lucide-react";
import { PageIntro } from "@/components/site";
import { EnrollmentForm } from "@/components/enrollment-form";
import { address, pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact us",
      "Connect with Vibhar Group in Jubilee Hills, Hyderabad. Share your questions, ideas, or partnership interests.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <main>
      <PageIntro
        eyebrow="GOOD CONVERSATIONS START HERE"
        title="Let’s make a connection."
        text="Have a question, a creative idea, or a community to connect? We’d love to hear from you."
      />
      <section className="section">
        <div className="container form-layout">
          <aside>
            <h2>Say hello.</h2>
            <div className="contact-detail">
              <MapPin />
              <div>
                <h3>Visit us</h3>
                <p>{address}</p>
              </div>
            </div>
            <div className="contact-detail">
              <Mail />
              <div>
                <h3>Email us</h3>
                <a href="mailto:support@vibhargroup.org">support@vibhargroup.org</a>
              </div>
            </div>
          </aside>
          <EnrollmentForm kind="contact" />
        </div>
      </section>
    </main>
  );
}
