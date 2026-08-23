"use client";

import { useReveal } from "@/lib/useReveal";

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <div id="about">
      <div className="section-label">
        <span className="n serif">02</span>
        <h2>About</h2>
        <div className="line" />
      </div>
      <div
        className="about"
        ref={ref}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
        }}
      >
        <p>
          I make photographs the way I take notes &mdash; quickly, honestly,
          and usually before I've decided what the picture is about. Most of
          this work happens on foot, in the hour before or after the light is
          easy. I care less about the perfect frame than the true one.
        </p>
        <div className="about-stats">
          <div className="stat">
            <b>120+</b>
            <span>Assignments shot</span>
          </div>
          <div className="stat">
            <b>14</b>
            <span>Countries covered</span>
          </div>
          <div className="stat">
            <b>6</b>
            <span>Group exhibitions</span>
          </div>
        </div>
      </div>
    </div>
  );
}
