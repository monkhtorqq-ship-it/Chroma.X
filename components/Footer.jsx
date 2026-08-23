"use client";

import { useReveal } from "@/lib/useReveal";
import ContactForm from "./ContactForm";

export default function Footer() {
  const [ref, visible] = useReveal();

  return (
    <footer className="pf-foot" id="contact">
      <div
        className="contact-inner"
        ref={ref}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
        }}
      >
        <div className="contact-left">
          <h3 className="serif">
            Let's make
            <br />
            something.
          </h3>
          <a className="mail" href="mailto:hello@abatbayar.mn">
            hello@abatbayar.mn
          </a>
          <div className="socials">
            <a
              href="https://www.instagram.com/xanaak__________"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a href="#">Behance</a>
            <a href="#">VSCO</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </footer>
  );
}
