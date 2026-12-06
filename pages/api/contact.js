import { guard, isEmail, linkCount, oneLine, str } from "@/src/server/protect";
import { sendEmail } from "@/src/server/sendEmail";

export const config = { api: { bodyParser: { sizeLimit: "32kb" } } };

export default async function handler(req, res) {
  if (!(await guard(req, res))) return;

  const name = oneLine(req.body.name, 100);
  const email = oneLine(req.body.email, 254);
  const message = str(req.body.message, 5000);

  if (!name || !message || !isEmail(email)) {
    return res
      .status(400)
      .json({ ok: false, error: "Please fill in your name, a valid email and a message." });
  }

  // Link-stuffed messages are almost always SEO or crypto spam.
  if (linkCount(message) > 2) return res.status(200).json({ ok: true });

  const sent = await sendEmail({
    subject: `Website contact: ${name}`,
    replyTo: email,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
  });

  if (!sent) {
    return res
      .status(502)
      .json({ ok: false, error: "Your message couldn't be sent. Please try again later." });
  }
  return res.status(200).json({ ok: true });
}
