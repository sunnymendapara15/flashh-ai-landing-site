import React from "react";
import Reveal from "./Reveal";

const BENEFITS = [
  {
    tag: "For everyone",
    title: "No code. No chaos.",
    body: "You shouldn’t need a developer to spin up a useful automation. Flashh speaks your language and builds the technical piece for you.",
  },
  {
    tag: "For builders",
    title: "Your power, multiplied",
    body: "Skip boilerplate and glue code. Describe what you’d otherwise hand-wire, and ship reliable flows in a fraction of the time.",
  },
  {
    tag: "For teams",
    title: "Calm, consistent operations",
    body: "Replace fragile manual processes with dependable automation that follows your rules every single time, from any device.",
  },
];

export default function Benefits() {
  return (
    <section className="benefits" id="benefits">
      <Reveal>
        <p className="section__eyebrow">Why Flashh</p>
        <h2 className="section__title">Powerful for builders. <span className="grad-text">Effortless for everyone.</span></h2>
      </Reveal>
      <div className="benefits__grid">
        {BENEFITS.map((b, i) => (
          <Reveal key={b.title} delay={i * 120}>
            <article className="benefit-card">
              <span className="benefit-card__tag">{b.tag}</span>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
