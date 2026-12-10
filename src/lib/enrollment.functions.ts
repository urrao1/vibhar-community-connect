import { createServerFn } from "@tanstack/react-start";
import { submissionSchema } from "./enrollment-schema";

export const submitEnrollment = createServerFn({ method: "POST" })
  .inputValidator((input) => submissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { kind, ...fields } = data;
    let error;
    if (kind === "membership" && "full_name" in fields) {
      ({ error } = await supabaseAdmin.from("membership_applications").insert(fields));
    } else if (kind === "community" && "community_name" in fields) {
      ({ error } = await supabaseAdmin.from("community_enrollments").insert(fields));
    } else if (kind === "contact" && "name" in fields) {
      ({ error } = await supabaseAdmin.from("contact_submissions").insert(fields));
    } else {
      throw new Error("Please check the form and try again.");
    }
    if (error) {
      console.error("Submission save failed:", error.code);
      throw new Error("We could not save your details. Please try again.");
    }
    // Owner email sending is added only after the sender domain is configured.
    return { saved: true };
  });
