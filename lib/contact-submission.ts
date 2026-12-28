import { contactSchema } from "@/lib/validators";
import type { z } from "zod";

export type ContactFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

type ContactData = z.infer<typeof contactSchema>;
const maxBodyLength = 96_000;

function reply(state: ContactFormState, status: number) {
  return Response.json(state, { status, headers: { "Cache-Control": "no-store" } });
}

export async function handleContactSubmission(
  request: Request,
  save: (data: ContactData) => Promise<unknown>,
) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") || new URL(request.url).host;
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      (origin && origin !== `https://${host}` && origin !== `http://${host}`)) {
    return reply({ success: false, message: "Please submit the form from the contact page." }, 403);
  }

  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json" && contentType !== "application/x-www-form-urlencoded") {
    return reply({ success: false, message: "Please submit the form from the contact page." }, 415);
  }
  if (Number(request.headers.get("content-length")) > maxBodyLength) {
    return reply({ success: false, message: "Your message is too large." }, 413);
  }

  let fields: unknown;
  try {
    const body = await request.text();
    if (body.length > maxBodyLength) {
      return reply({ success: false, message: "Your message is too large." }, 413);
    }
    fields = contentType === "application/json" ? JSON.parse(body) : Object.fromEntries(new URLSearchParams(body));
  } catch {
    return reply({ success: false, message: "Please review your fields and try again." }, 400);
  }

  const parsed = contactSchema.safeParse(fields);
  if (!parsed.success) {
    return reply({ success: false, message: "Please review your fields and try again.", errors: parsed.error.flatten().fieldErrors }, 422);
  }

  try {
    await save({ ...parsed.data, phone: parsed.data.phone || undefined });
  } catch {
    // Do not log submitted personal information or return database details.
    console.error("[contact] Unable to persist submission.");
    return reply({ success: false, message: "We could not confirm your message was received. Please contact our team directly if the problem continues." }, 503);
  }

  return reply({ success: true, message: "Message received. Our team will respond shortly." }, 201);
}
