import React, { useState } from "react";
import Reveal from "./Reveal";

const FAQS = [
  {
    q: "Do I need to know how to code?",
    a: "Not at all. Flashh is built for everyday people. You describe what you want in plain conversation, and Flashh handles the technical construction.",
  },
  {
    q: "What apps can Flashh connect to?",
    a: "Flashh connects to 40+ popular tools including Gmail, Slack, Notion, Google Sheets, CRMs, calendars and more. New integrations ship regularly.",
  },
  {
    q: "How long does it take to build a workflow?",
    a: "Most flows go from description to live in under five minutes. Complex automations may need a quick review, but the heavy lifting is already done.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. Flashh uses encryption in transit and at rest, strict access controls, and never sells your data. It only touches what your flows require.",
  },
  {
    q: "Can I edit a workflow Flashh created?",
    a: "Absolutely. Every flow is fully transparent and editable, so you can refine any step, condition, or action at any time.",
  },
  {
    q: "What happens on the free plan?",
    a: "You get up to 3 active flows and 5 integrations free forever. Upgrade when you're ready for unlimited automation across your whole team.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq" id="faq">
      <Reveal>
        <p className="section__eyebrow">FAQ</p>
        <h2 className="section__title">Questions, <span className="grad-text">answered</span></h2>
      </Reveal>
      <div className="faq__list">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="faq__item">
              <button
                className="faq__q"
                aria-expanded={isOpen}
                aria-controls={`faq-p-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {item.q}
                <span className="faq__icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
              <div id={`faq-p-${i}`} className={`faq__a ${isOpen ? "is-open" : ""}`}>
                {isOpen && <p>{item.a}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
