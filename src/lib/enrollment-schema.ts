import { z } from "zod";
const name = z.string().trim().min(1, "Please enter your name.").max(100);
const email = z.string().trim().email("Please enter a valid email address.").max(255);
const phone = z
  .string()
  .trim()
  .max(40)
  .regex(/^[+\d\s()-]*$/, "Please enter a valid phone number.");
export const interestOptions = [
  "health",
  "education",
  "safety",
  "creative-media",
  "community-media",
] as const;
export const submissionSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("membership"),
    full_name: name,
    email,
    phone,
    neighborhood: z.string().trim().max(120),
    interests: z
      .array(z.enum(interestOptions))
      .min(1, "Please choose at least one interest.")
      .max(5),
    note: z.string().trim().max(1000),
  }),
  z.object({
    kind: z.literal("community"),
    community_name: z.string().trim().min(1, "Please enter your community name.").max(120),
    contact_name: name,
    email,
    phone,
    area: z.string().trim().min(1, "Please enter your area.").max(120),
    estimated_people: z.number().int().min(1).max(100000).nullable(),
    needs: z.string().trim().min(1, "Please tell us what your community needs.").max(2000),
  }),
  z.object({
    kind: z.literal("contact"),
    name,
    email,
    phone,
    message: z.string().trim().min(1, "Please enter a message.").max(2000),
  }),
]);
export type Submission = z.infer<typeof submissionSchema>;
