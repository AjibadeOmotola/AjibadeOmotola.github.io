"use server";

import { formspreeFormId } from "@/lib/env";

export type ContactState = { status: "idle" | "success" | "error"; message: string };

const MAX = { name: 200, email: 320, opportunity: 100, subject: 300, message: 5000 };

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real visitors never fill this hidden field.
  if (String(formData.get("_gotcha") ?? "")) {
    return { status: "success", message: "Thanks! Your message has been sent." };
  }

  const field = (k: keyof typeof MAX) => String(formData.get(k) ?? "").trim().slice(0, MAX[k]);
  const name = field("name");
  const email = field("email");
  const opportunity = field("opportunity");
  const subject = field("subject");
  const message = field("message");

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Please enter your name and a valid email address." };
  }
  if (!message) {
    return { status: "error", message: "Please write a short message." };
  }

  try {
    const res = await fetch(`https://formspree.io/f/${formspreeFormId()}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, opportunity, subject, message, _replyto: email }),
    });
    if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
    return { status: "success", message: "Thanks! Your message has been sent. I'll reply soon." };
  } catch (err) {
    console.error("Contact form failed:", err);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again or email me directly.",
    };
  }
}
