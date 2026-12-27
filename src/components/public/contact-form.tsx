"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function PublicContactForm({ websiteId }: { websiteId: string }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // Honeypot field: silently accept bots without storing their submission.
    if (String(data.get("companyWebsite") || "").trim()) {
      setMessage("Thanks. Your message has been received.");
      form.reset();
      return;
    }
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const body = String(data.get("message") || "").trim();
    if (name.length < 1 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.length < 1 || body.length > 5000) {
      setMessage("Please check your name, email and message.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.from("contact_messages").insert({
        website_id: websiteId,
        sender_name: name,
        sender_email: email,
        message: body,
      });
      if (error) throw error;
      form.reset();
      setMessage("Thanks! Your message has been sent.");
    } catch {
      setMessage("Sorry, your message could not be sent. Please try again later.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="public-contact-form" onSubmit={submit}>
      <label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>Your message<textarea name="message" rows={5} maxLength={5000} required /></label>
      <div className="contact-honeypot" aria-hidden="true">
        <label>Company website<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
