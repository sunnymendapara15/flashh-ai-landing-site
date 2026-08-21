import React, { useState } from "react";
import Reveal from "./Reveal";

const STEPS = [
  {
    key: "describe",
    step: "01",
    title: "Describe the outcome",
    body: "Type what you want to happen in everyday language. “Whenever a form is submitted, create a task and email the owner.”",
    visual: "💬 → 📝",
  },
  {
    key: "connect",
    step: "02",
    title: "Connect what it needs",
    body: "Flashh maps the required apps and asks for access. One click, and your accounts are safely linked.",
    visual: "🔗 Apps linked",
  },
  {
    key: "launch",
    step: "03",
    title: "Review & launch",
    body: "See every step laid out clearly. Adjust anything, then go live — Flashh runs your workflow exactly as designed.",
    visual: "🚀 Live",
  },
];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section className="showcase" id="showcase">
      <Reveal>
        <p className="section__eyebrow">How it works</p>
        <h2 className="section__title">Three words to <span className="grad-text">a finished workflow</span></h2>
        <p className="section__lead">No tutorials, no drag-and-drop maze. Flashh meets you where you are.</p>
      </Reveal>

      <div className="showcase__tabs" role="tablist" aria-label="How Flashh works">
        {STEPS.map((s, i) => (
          <button
            key={s.step}
            role="tab"
            id={`tab-${s.step}`}
            aria-selected={active === i}
            aria-controls={`panel-${s.step}`}
            className={`showcase__tab ${active === i ? "is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="showcase__tab-num">{s.step}</span> {s.title}
          </button>
        ))}
      </div>

      <Reveal key={active} delay={60} className="showcase__panel-wrap">
        <div className="showcase__panel" role="tabpanel" id={`panel-${step.step}`} aria-labelledby={`show-${step.step}`}>
          <div className="showcase__copy">
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
          <div className="showcase__visual" aria-hidden="true">
            <span className="showcase__visual-icon">{step.visual}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
