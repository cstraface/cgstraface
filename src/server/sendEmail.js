// Sends a plain-text email through Resend's HTTP API (https://resend.com/docs/api-reference/emails/send-email).
// Plain text only, so nothing a visitor types is ever rendered as HTML.
//
// Env:
//   RESEND_API_KEY      required in production
//   CONTACT_TO_EMAIL    where messages are delivered
//   CONTACT_FROM_EMAIL  verified sender, e.g. "cgstraface.com <forms@cgstraface.com>"
//                       (defaults to Resend's shared test sender, which can only
//                       deliver to the Resend account owner's address)

export async function sendEmail({ subject, text, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "development") {
      console.log(
        "\n[dev] RESEND_API_KEY / CONTACT_TO_EMAIL not set. Email that would be sent:\n" +
          `Subject: ${subject}\nReply-To: ${replyTo}\n\n${text}\n`
      );
      return true;
    }
    console.error("RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return false;
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject, text, reply_to: replyTo }),
    });
    if (!r.ok) {
      console.error("Resend error:", r.status, await r.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("Resend request failed:", err);
    return false;
  }
}
