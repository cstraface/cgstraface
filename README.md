# cgstraface

Next.js (pages router) site for cgstraface.com, deployed on Vercel.

## Local dev

```sh
pnpm install
pnpm dev
```

With no env vars set, local dev uses Cloudflare's always-pass Turnstile test keys and prints form emails to the terminal instead of sending them.

## Forms and spam protection

The contact form (`/api/contact`) and project brief (`/api/intake`) post to server routes. Those routes check, in order: a hidden honeypot field, minimum time on page, a per-IP rate limit, and a Cloudflare Turnstile token verified on the server. Only then is the email sent through Resend. No email credentials ship to the browser.

Required env vars in production (see `.env.example`):

| Name | Where to get it |
| --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare dashboard → Turnstile → Add site |
| `RESEND_API_KEY` | resend.com → API Keys |
| `CONTACT_TO_EMAIL` | The inbox that receives messages |
| `CONTACT_FROM_EMAIL` | A sender on a domain verified in Resend |

## Where things live

- `src/content/site.js`: all home page copy
- `src/content/intakeOptions.js`: intake form choices, shared by the form and the API
- `styles/globals.css`: the only stylesheet
