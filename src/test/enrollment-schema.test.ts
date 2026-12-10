import { describe, expect, it } from "vitest";
import { submissionSchema } from "@/lib/enrollment-schema";
const member = {
  kind: "membership",
  full_name: "Test Member",
  email: "test@example.com",
  phone: "",
  neighborhood: "",
  interests: ["health"],
  note: "",
};
describe("Enrollment validation", () => {
  it("accepts membership with a selected interest", () => {
    expect(submissionSchema.safeParse(member).success).toBe(true);
  });
  it("rejects membership without an interest", () => {
    expect(submissionSchema.safeParse({ ...member, interests: [] }).success).toBe(false);
  });
  it("rejects invalid email addresses", () => {
    expect(submissionSchema.safeParse({ ...member, email: "invalid" }).success).toBe(false);
  });
  it("requires community needs", () => {
    expect(
      submissionSchema.safeParse({
        kind: "community",
        community_name: "Test community",
        contact_name: "Test",
        email: "test@example.com",
        phone: "",
        area: "Hyderabad",
        estimated_people: 10,
        needs: "",
      }).success,
    ).toBe(false);
  });
  it("requires a contact message", () => {
    expect(
      submissionSchema.safeParse({
        kind: "contact",
        name: "Test",
        email: "test@example.com",
        phone: "",
        message: "",
      }).success,
    ).toBe(false);
  });
});
