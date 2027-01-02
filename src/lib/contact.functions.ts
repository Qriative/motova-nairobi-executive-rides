import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactRequestSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  service: z.string().trim().min(1).max(120),
  message: z.string().trim().min(1).max(2000),
  website: z.string().max(200).optional().default(""),
});

export const submitContactRequest = createServerFn({ method: "POST" })
  .inputValidator((input) => contactRequestSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website.trim()) {
      return { ok: true };
    }

    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      full_name: data.fullName,
      email: data.email,
      service: data.service,
      message: data.message,
    });

    if (error) {
      console.error("[contact form] Could not save a website enquiry:", error.message);
      return { ok: false };
    }

    await notifyOwner(
      {
        subject: "New Motova website enquiry",
        text: [
          `Name: ${data.fullName}`,
          `Email: ${data.email}`,
          `Service: ${data.service}`,
          "",
          data.message,
        ].join("\n"),
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `contact-${id}`,
      },
    );

    return { ok: true };
  });