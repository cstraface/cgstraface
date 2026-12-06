import { useRef, useState } from "react";

/**
 * Shared submit logic for the contact and intake forms. Adds the anti-spam
 * fields (Turnstile token, honeypot, start time) and posts JSON to `endpoint`.
 */
export default function useProtectedSubmit(endpoint) {
  const startedAt = useRef(Date.now());
  const turnstile = useRef(null);
  const [token, setToken] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function submit(payload) {
    if (!token) {
      setStatus("error");
      setError("Please wait for the spam check below to finish, then try again.");
      return false;
    }
    setStatus("sending");
    setError("");
    try {
      const r = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          website: honeypot,
          startedAt: startedAt.current,
          turnstileToken: token,
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      return true;
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
      return false;
    } finally {
      // Turnstile tokens are single-use.
      turnstile.current?.reset();
    }
  }

  // Hidden from people (and screen readers); bots that fill every field trip it.
  const honeypotField = (
    <div className="hp" aria-hidden="true">
      <label>
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </label>
    </div>
  );

  return { submit, status, error, token, setToken, turnstile, honeypotField };
}
