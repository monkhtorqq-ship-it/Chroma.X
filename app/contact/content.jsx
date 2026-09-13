"use client";

import { useState } from "react";

export default function ContactContent() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="w-full bg-white text-black py-16 md:py-8 px-6 font-sans">
      {/* max-w-[800px] болон mx-auto ашиглан бусад хуудас шиг дэлгэцийн яг голоор байрлуулна */}
      <div className="max-w-[800px] mx-auto space-y-16">

        {/* Топ гарчиг ба сошиал/холбоо барих мэдээлэл */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 md:pb-16 border-b border-neutral-200 items-start md:items-end">
          
          {/* Зүүн талын гарчиг */}
          <div className="md:col-span-7 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-neutral-400 block">
              CONTACT & REPRESENTATION
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight leading-none text-black">
              LET&apos;S TALK <br />
              <span className="italic font-light">Chroma.X</span>
            </h1>
          </div>

          {/* Баруун талд байрлах Instagram болон Mail линкүүд */}
          <div className="md:col-span-5 flex flex-col md:items-end space-y-4 text-xs font-mono tracking-wider">
            <div>
              <p className="text-neutral-400 text-[10px] uppercase font-sans mb-3">CONNECT</p>
              
              <div className="flex flex-col md:items-end space-y-2">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/chroma__x?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:opacity-50 transition-opacity p-1 group"
                >
                  <span className="text-neutral-500 group-hover:text-black transition-colors uppercase text-[11px]">Instagram</span>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* Direct Mail Link */}
                <a
                  href="mailto:contact@chromax.com"
                  className="flex items-center gap-2 hover:opacity-50 transition-opacity p-1 group"
                >
                  <span className="text-neutral-500 group-hover:text-black transition-colors uppercase text-[11px]">Direct Mail</span>
                  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Форм хэсэг */}
        <div className="w-full">
          {submitted ? (
            <div className="py-16 md:py-20 space-y-4">
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-black">
                [ MESSAGE RECEIVED ]
              </span>
              <p className="text-neutral-600 text-sm leading-relaxed font-light">
                Thank you for your request. Our team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10 md:space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] tracking-[0.25em] uppercase font-bold text-neutral-400 block">
                    NAME *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-neutral-300 pb-3 text-sm focus:outline-none focus:border-black transition-colors rounded-none placeholder:text-neutral-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] tracking-[0.25em] uppercase font-bold text-neutral-400 block">
                    EMAIL *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@email.com"
                    className="w-full bg-transparent border-b border-neutral-300 pb-3 text-sm focus:outline-none focus:border-black transition-colors rounded-none placeholder:text-neutral-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] tracking-[0.25em] uppercase font-bold text-neutral-400 block">
                  MESSAGE *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about the shoot, the dates, the mood you're after."
                  className="w-full bg-transparent border-b border-neutral-300 pb-3 text-sm focus:outline-none focus:border-black transition-colors resize-none rounded-none placeholder:text-neutral-300"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-10 py-4 bg-black text-white text-xs font-bold tracking-[0.25em] uppercase hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                SEND MESSAGE
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}