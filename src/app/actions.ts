"use server";

import { Resend } from "resend";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function sendContactMessage(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { status: "error", message: "Veuillez remplir les champs requis." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;

  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_EMAIL_TO is not configured.");
    return {
      status: "error",
      message: "Le formulaire est temporairement indisponible. Appelez-nous au 450-434-0882.",
    };
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: process.env.CONTACT_EMAIL_FROM ?? "Nutrition Suprême <onboarding@resend.dev>",
      to,
      replyTo: email,
      subject: `Nouvelle demande de contact — ${name}`,
      text: `Nom : ${name}\nCourriel : ${email}\nTéléphone : ${phone || "—"}\n\nMessage :\n${message}`,
    });
    return { status: "success" };
  } catch (err) {
    console.error("Contact form send failed:", err);
    return {
      status: "error",
      message: "L'envoi a échoué. Veuillez réessayer ou nous appeler au 450-434-0882.",
    };
  }
}
