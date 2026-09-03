"use client";

import { useState } from "react";

export default function Footer() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field, val) => {
    setValues((v) => ({ ...v, [field]: val }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  };

  const handleSubmit = (e) => {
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
  };

  return (
    <footer className="w-full bg-[white] text-[#ECE8DF] min-h-[calc(100vh-80px)] flex items-center py-16 px-6 md:px-16">
      <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Зүүн тал */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-4xl md:text-6xl font-light leading-tight">
            Let's make <br />
            <em className="italic">something.</em>
          </h3>

          <a
            href="mailto:hello@abatbayar.mn"
            className="text-[#C9A868] underline decoration-[#C9A868] text-base md:text-xl w-max hover:opacity-80 transition-opacity"
          >
            hello@abatbayar.mn
          </a>

          <div className="flex gap-6 text-xs uppercase tracking-[0.14em] text-[#8C8A82] mt-8">
            <a
              href="https://www.instagram.com/xanaak__________"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ECE8DF] transition-colors"
            >
              Instagram
            </a>
            <a href="#" className="hover:text-[#ECE8DF] transition-colors">
              Behance
            </a>
            <a href="#" className="hover:text-[#ECE8DF] transition-colors">
              VSCO
            </a>
          </div>
        </div>

        {/* Баруун тал: Маягт */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="cf-name" className="text-[11px] uppercase tracking-[0.1em] text-[#8C8A82]">
                Name
              </label>
              <input
                id="cf-name"
                type="text"
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your name"
                className="bg-transparent border-b border-[#2A2A27] text-[#ECE8DF] text-sm py-2 outline-none focus:border-[#C9A868] transition-colors placeholder:text-[#55534D]"
              />
              {errors.name && <span className="text-[11px] text-[#C9704A]">{errors.name}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="cf-email" className="text-[11px] uppercase tracking-[0.1em] text-[#8C8A82]">
                Email
              </label>
              <input
                id="cf-email"
                type="email"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@email.com"
                className="bg-transparent border-b border-[#2A2A27] text-[#ECE8DF] text-sm py-2 outline-none focus:border-[#C9A868] transition-colors placeholder:text-[#55534D]"
              />
              {errors.email && <span className="text-[11px] text-[#C9704A]">{errors.email}</span>}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="cf-message" className="text-[11px] uppercase tracking-[0.1em] text-[#8C8A82]">
              Message
            </label>
            <textarea
              id="cf-message"
              rows={4}
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder="Tell me about the shoot, the dates, the mood you're after."
              className="bg-transparent border-b border-[#2A2A27] text-[#ECE8DF] text-sm py-2 outline-none resize-none focus:border-[#C9A868] transition-colors placeholder:text-[#55534D]"
            />
            {errors.message && <span className="text-[11px] text-[#C9704A]">{errors.message}</span>}
          </div>

          <button
            type="submit"
            className="self-start mt-2 border border-[#C9A868] text-[#C9A868] text-xs uppercase tracking-[0.12em] px-7 py-3 hover:bg-[#C9A868] hover:text-[#111110] transition-all duration-300 cursor-pointer"
          >
            {sent ? "Opening mail app..." : "Send message"}
          </button>
        </form>
      </div>
    </footer>
  );
}