"use server";

import { z } from "zod";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().optional(),
  description: z.string().min(10, "Please describe your project (min 10 characters)"),
  deadline: z.string().optional(),
  additional: z.string().optional(),
  honeypot: z.string().max(0, "Spam detected").optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export async function sendContactEmail(data: ContactFormData) {
  try {
    const validated = contactSchema.parse(data);

    if (validated.honeypot && validated.honeypot.length > 0) {
      return { success: true }; // silently ignore bots
    }

    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.RESEND_TO_EMAIL!,
      subject: `New Project Inquiry: ${validated.service} from ${validated.name}`,
      replyTo: validated.email,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6">
          <h2>New Inquiry from KaysMedia Website</h2>
          <p><strong>Name:</strong> ${validated.name}</p>
          <p><strong>Email:</strong> ${validated.email}</p>
          <p><strong>Phone:</strong> ${validated.phone || "-"}</p>
          <p><strong>WhatsApp:</strong> ${validated.whatsapp || "-"}</p>
          <p><strong>Company:</strong> ${validated.company || "-"}</p>
          <p><strong>Service:</strong> ${validated.service}</p>
          <p><strong>Budget:</strong> ${validated.budget || "-"}</p>
          <p><strong>Deadline:</strong> ${validated.deadline || "-"}</p>
          <hr />
          <p><strong>Project Description:</strong><br/>${validated.description}</p>
          <p><strong>Additional:</strong><br/>${validated.additional || "-"}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false, error: error.message };
    }

    console.log("Email sent to", process.env.RESEND_TO_EMAIL);
    return { success: true };

  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors.map((e) => e.message).join(", ") };
    }
    console.error(error);
    return { success: false, error: "Something went wrong. Please try again." };
  }
}