import { afterEach, describe, expect, it, vi } from "vitest";
import { deliverSubmission, FORM_ENDPOINT } from "@/lib/form-delivery";
import type { Submission } from "@/lib/enrollment-schema";

const member = {
  kind: "membership",
  full_name: "Test Member",
  email: "test@example.com",
  phone: "",
  neighborhood: "Hyderabad",
  interests: ["health"],
  note: "Test request",
} satisfies Submission;

afterEach(() => vi.unstubAllGlobals());

describe("Form email delivery", () => {
  it("sends enrollment details only to the fixed Vibhar support recipient", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: "true" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await deliverSubmission(member);

    expect(FORM_ENDPOINT).toBe("https://formsubmit.co/ajax/support@vibhargroup.org");
    expect(fetchMock).toHaveBeenCalledOnce();
    const [endpoint, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(endpoint).toBe(FORM_ENDPOINT);
    expect(options.method).toBe("POST");
    const payload = JSON.parse(String(options.body)) as Record<string, unknown>;
    expect(payload["email"]).toBe("test@example.com");
    expect(payload["kind"]).toBe("membership");
    expect(payload["_subject"]).toBe("New membership enrollment — Vibhar Group");
  });

  it("reports a rejected email handoff instead of showing success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ success: "false" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(deliverSubmission(member)).rejects.toThrow("did not accept");
  });
});
