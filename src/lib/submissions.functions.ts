import { createServerFn } from "@tanstack/react-start";
import {
  contactSubmissionSchema,
  volunteerSubmissionSchema,
} from "./submission-schemas";

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    if (error) {
      return { ok: false, message: "We couldn't save your message. Please try again." };
    }
    if (data.website) return { ok: true, message: "Message received." };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New Parijayee Pakhi website enquiry",
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );

    return { ok: true, message: "Message received." };
  });

export const submitVolunteerForm = createServerFn({ method: "POST" })
  .inputValidator((data) => volunteerSubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("volunteer_applications").insert({
      id,
      name: data.name,
      email: data.email,
      interest: data.interest,
      message: data.message,
    });

    if (error) {
      return { ok: false, message: "We couldn't save your interest. Please try again." };
    }
    if (data.website) return { ok: true, message: "Application received." };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New Parijayee Pakhi volunteer interest",
        text: `Name: ${data.name}\nEmail: ${data.email}\nWould like to help with: ${data.interest}\n\n${data.message}`,
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `volunteer-${id}` },
    );

    return { ok: true, message: "Application received." };
  });