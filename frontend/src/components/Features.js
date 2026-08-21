import React from "react";
import Reveal from "./Reveal";

const FEATURES = [
  {
    icon: "🗣",
    title: "Natural language, no code",
    body: "Describe what you want in plain words. Flashh understands intent and turns it into a precise, working automation.",
  },
  {
    icon: "🔌",
    title: "Connects your apps",
    body: "Gmail, Slack, Notion, CRMs, sheets and 35+ more — Flashh wires them together so your data flows where it should.",
  },
  {
    icon: "🧠",
    title: "Thinks in steps",
    body: "Every idea becomes a logical sequence of triggers, conditions, and actions — invisible complexity, handled for you.",
  },
  {
    icon: "🔍",
    title: "Transparent & editable",
    body: "See exactly what Flashh built, then tweak any step. Total visibility, zero black-box guessing.",
  },
  {
    icon: "⚡",
    title: "Launches in minutes",
    body: "From sentence to live workflow in record time. Most automations are ready before your coffee gets cold.",
  },
  {
    icon: "🛡",
    title: "Safe by default",
    body: "Enterprise-grade security and permissions keep your data private, encrypted, and under your control.",
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <Reveal>
        <p className="section__eyebrow">Features</p>
        <h2 className="section__title">Everything you need to <span className="grad-text">automate anything</span></h2>
        <p className="section__lead">From idea to workflow in one conversation. Flashh handles the heavy lifting so you can focus on what matters.</p>
      </Reveal>
      <div className="features__grid">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 90}>
            <article className="feature-card">
              <span className="feature-card__icon" aria-hidden="true">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
