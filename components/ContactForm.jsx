"use client";

import { useState } from "react";

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(field, val) {
    setValues((v) => ({ ...v, [field]: val }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name";
    if (!values.email.trim() || !values.email.includes("@"))
      nextErrors.email = "Enter a valid email";
    if (!values.message.trim())
      nextErrors.message = "Say a little about the project";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Project inquiry from ${values.name}`);
    const body = encodeURIComponent(
      `${values.message}\n\n— ${values.name} (${values.email})`
    );
    window.location.href = `mailto:hello@abatbayar.mn?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="cf-row">
        <div className="cf-field">
          <label htmlFor="cf-name">Name</label>
          <input
            id="cf-name"
            type="text"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
          />
          {errors.name && <span className="cf-error">{errors.name}</span>}
        </div>
        <div className="cf-field">
          <label htmlFor="cf-email">Email</label>
          <input
            id="cf-email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@email.com"
          />
          {errors.email && <span className="cf-error">{errors.email}</span>}
        </div>
      </div>
      <div className="cf-field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          rows={4}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Tell me about the shoot, the dates, the mood you're after."
        />
        {errors.message && <span className="cf-error">{errors.message}</span>}
      </div>
      <button type="submit" className="cf-submit">
        {sent ? "Opening your mail app…" : "Send message"}
      </button>
    </form>
  );
}
