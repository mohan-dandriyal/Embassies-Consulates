import { ContactData } from "@/types/template.type";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ message: "Invalid enquiry." }, { status: 400 });
  }

  const values = body as Record<string, unknown>;
  const enquiry: Record<string, string> = {};

  for (const field of ContactData.form.fields) {
    const input = values[field.name];
    const value = typeof input === "string" ? input.trim() : "";
    const limit = field.type === "textarea" ? 5000 : 254;
    if (
      (field.required && !value) ||
      value.length > limit ||
      (value && field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) ||
      (value && field.type === "select" && !field.options?.includes(value))
    ) {
      return Response.json({ message: "Check the enquiry fields and try again." }, { status: 400 });
    }
    enquiry[field.name] = value;
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhook) {
    return Response.json({ message: "Online enquiries are currently unavailable." }, { status: 503 });
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return Response.json({ ok: true });
  } catch {
    // Provider details stay on the server.
  }

  return Response.json({ message: "Unable to send your enquiry. Please try again." }, { status: 502 });
}
