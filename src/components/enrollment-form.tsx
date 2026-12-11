import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { deliverSubmission, formSubject } from "@/lib/form-delivery";
import { interestOptions, submissionSchema } from "@/lib/enrollment-schema";

export function EnrollmentForm({ kind }: { kind: "membership" | "community" | "contact" }) {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [validation, setValidation] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const get = (key: string) => String(values.get(key) ?? "");
    const common = { kind, email: get("email"), phone: get("phone") };
    const raw =
      kind === "membership"
        ? {
            ...common,
            full_name: get("name"),
            neighborhood: get("neighborhood"),
            interests: values.getAll("interests"),
            note: get("note"),
          }
        : kind === "community"
          ? {
              ...common,
              community_name: get("community_name"),
              contact_name: get("name"),
              area: get("area"),
              estimated_people: get("estimated_people") ? Number(get("estimated_people")) : null,
              needs: get("needs"),
            }
          : { ...common, name: get("name"), message: get("message") };
    const parsed = submissionSchema.safeParse(raw);
    if (!parsed.success) {
      setValidation(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    setValidation("");
    setSubmitting(true);
    try {
      await deliverSubmission(parsed.data, get("_honey"));
      setSent(true);
    } catch {
      setValidation(
        "We could not send your form. Please try again or email support@vibhargroup.org.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (sent)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={38} />
        <h2>Thank you for reaching out.</h2>
        <p>
          Your {kind === "contact" ? "message" : "enrollment request"} has been sent to Vibhar
          Group.
        </p>
        <button
          type="button"
          className="button secondary"
          onClick={() => {
            setSent(false);
            setValidation("");
          }}
        >
          Submit another {kind === "contact" ? "message" : "request"}
        </button>
      </div>
    );

  return (
    <form
      className="enrollment-form"
      action="https://formsubmit.co/support@vibhargroup.org"
      method="POST"
      onSubmit={onSubmit}
      aria-busy={submitting}
    >
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="_subject" value={formSubject(kind)} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <label className="form-honeypot" aria-hidden="true">
        Leave this field empty
        <input name="_honey" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      {kind === "community" && (
        <label>
          Community or institution name
          <input
            name="community_name"
            required
            maxLength={120}
            placeholder="Your community’s name"
          />
        </label>
      )}
      <div className="form-row">
        <label>
          {kind === "community" ? "Contact person’s name" : "Full name"}
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your full name"
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone number <span>(optional)</span>
          <input
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            placeholder="Your phone number"
          />
        </label>
        {kind !== "contact" && (
          <label>
            {kind === "community" ? "Area or neighborhood" : "Neighborhood (optional)"}
            <input
              name={kind === "community" ? "area" : "neighborhood"}
              required={kind === "community"}
              maxLength={120}
              placeholder="e.g. Hyderabad"
            />
          </label>
        )}
      </div>
      {kind === "membership" && (
        <>
          <fieldset>
            <legend>How would you like to contribute?</legend>
            <div className="interest-options">
              {interestOptions.map((item) => (
                <label key={item}>
                  <input type="checkbox" name="interests" value={item} />
                  {
                    {
                      health: "Health awareness",
                      education: "Education",
                      safety: "Community safety",
                      "creative-media": "Art, audio & video",
                      "community-media": "Community outreach",
                    }[item]
                  }
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            A little about you <span>(optional)</span>
            <textarea
              name="note"
              maxLength={1000}
              rows={4}
              placeholder="Tell us about your interests or skills."
            />
          </label>
        </>
      )}
      {kind === "community" && (
        <>
          <label>
            Estimated number of people <span>(optional)</span>
            <input
              type="number"
              name="estimated_people"
              min={1}
              max={100000}
              placeholder="e.g. 50"
            />
          </label>
          <label>
            What support does your community need?
            <textarea
              name="needs"
              required
              maxLength={2000}
              rows={4}
              placeholder="Tell us about your health, safety, or education awareness needs."
            />
          </label>
        </>
      )}
      {kind === "contact" && (
        <label>
          Your message
          <textarea
            name="message"
            required
            maxLength={2000}
            rows={5}
            placeholder="How can we help?"
          />
        </label>
      )}
      <label className="consent">
        <input type="checkbox" required />I agree that Vibhar Group may use these details to respond
        to my request.
      </label>
      {validation && (
        <p className="form-error" role="alert">
          {validation}
        </p>
      )}
      <button className="button" type="submit" disabled={submitting}>
        {submitting
          ? "Sending your details…"
          : kind === "contact"
            ? "Send message"
            : "Submit enrollment"}
        <ArrowUpRight size={18} />
      </button>
      <p className="form-note">
        Your details are sent by email to Vibhar Group and used only to respond. Enrollment is a
        request, not an automatic confirmation of membership or service.
      </p>
    </form>
  );
}
