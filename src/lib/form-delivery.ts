import type { Submission } from "@/lib/enrollment-schema";

export const FORM_ENDPOINT = "https://formsubmit.co/ajax/support@vibhargroup.org";

const subjects: Record<Submission["kind"], string> = {
  membership: "New membership enrollment — Vibhar Group",
  community: "New community enrollment — Vibhar Group",
  contact: "New contact message — Vibhar Group",
};

export function formSubject(kind: Submission["kind"]) {
  return subjects[kind];
}

export async function deliverSubmission(submission: Submission, honeypot = "") {
  const fields = Object.fromEntries(
    Object.entries(submission).map(([key, value]) => [
      key,
      Array.isArray(value) ? value.join(", ") : value,
    ]),
  );
  const response = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...fields,
      _subject: formSubject(submission.kind),
      _template: "table",
      _captcha: "false",
      _honey: honeypot,
    }),
  });
  const result = (await response.json().catch(() => null)) as {
    success?: boolean | string;
  } | null;
  const accepted = result?.success === true || result?.success === "true";
  if (!response.ok || !accepted) {
    throw new Error("The email service did not accept the form.");
  }
}
