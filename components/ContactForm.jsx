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
    <form className="w-full max-w-xl space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-name" className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">Name</label>
          <input
            id="cf-name"
            type="text"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
            className="border-b border-neutral-300 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-transparent"
          />
          {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="cf-email" className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">Email</label>
          <input
            id="cf-email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@email.com"
            className="border-b border-neutral-300 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-transparent"
          />
          {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="cf-message" className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">Message</label>
        <textarea
          id="cf-message"
          rows={4}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Tell me about the shoot, the dates, the mood you're after."
          className="border-b border-neutral-300 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-transparent resize-none"
        />
        {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
      </div>

      <button 
        type="submit" 
        className="w-full py-4 bg-black text-white text-xs uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors cursor-pointer mt-4"
      >
        {sent ? "Opening your mail app…" : "Send message"}
      </button>
    </form>
  );
}