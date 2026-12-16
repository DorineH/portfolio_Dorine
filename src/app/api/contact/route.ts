import { Resend } from "resend";
import { NextResponse } from "next/server";

// Adresse qui reçoit les messages du formulaire.
// L'expéditeur de test onboarding@resend.dev n'écrit qu'à l'adresse du compte
// Resend : changer CONTACT_TO_EMAIL dans Vercel seulement après avoir mis à jour
// le compte Resend (ou vérifié un domaine).
const DEFAULT_RECIPIENT = "dorine.h13@gmail.com";

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim();
    const subject = String(body.subject ?? "")
      .replace(/\s+/g, " ")
      .trim();
    const message = String(body.message ?? "").trim();

    if (!/^\S+@\S+\.\S+$/.test(email) || !message) {
      return NextResponse.json(
        { error: "E-mail ou message manquant." },
        { status: 400 },
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Portfolio Dorine Henry <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT],
      replyTo: email,
      subject: `Contact Portfolio : ${subject || "sans sujet"}`,
      html: `
        <h2>Nouveau message depuis ton portfolio</h2>
        <p><strong>E-mail :</strong> ${escapeHtml(email)}</p>
        <p><strong>Sujet :</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message :</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      console.error("Resend:", error);
      return NextResponse.json({ error: "Envoi impossible." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Envoi impossible." }, { status: 500 });
  }
}
