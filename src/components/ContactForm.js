import { useState } from "react";
import Turnstile from "./Turnstile";
import useProtectedSubmit from "./useProtectedSubmit";

const EMPTY = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const { submit, status, error, setToken, turnstile, honeypotField } =
    useProtectedSubmit("/api/contact");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    if (await submit(form)) setForm(EMPTY);
  }

  if (status === "sent") {
    return (
      <div className="form-card form-success" role="status">
        <h3>Thanks, message received.</h3>
        <p>I&rsquo;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            value={form.name}
            onChange={onChange}
          />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={form.email}
            onChange={onChange}
          />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea
          name="message"
          required
          rows={6}
          maxLength={5000}
          value={form.message}
          onChange={onChange}
        />
      </label>
      {honeypotField}
      <Turnstile ref={turnstile} onToken={setToken} />
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
