import React from "react";
import Reveal from "./Reveal";

const COMPANIES = ["NovaCorp", "Brightline", "Orbitly", "Fieldmark", "Lumen", "Hexadome"];
const STATS = [
  { value: "120K+", label: "workflows automated" },
  { value: "40+", label: "apps connected" },
  { value: "98%", label: "less setup time" },
  { value: "4.9/5", label: "average rating" },
];

export default function SocialProof() {
  return (
    <section className="social" aria-label="Trusted by companies and key stats">
      <Reveal>
        <p className="social__lead">Trusted by fast-moving teams at</p>
        <div className="social__logos">
          {COMPANIES.map((c) => (
            <span key={c} className="social__logo">{c}</span>
          ))}
        </div>
      </Reveal>
      <Reveal delay={120}>
        <div className="social__stats">
          {STATS.map((s) => (
            <div key={s.label} className="social__stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
