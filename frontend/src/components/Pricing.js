import React, { useState } from "react";
import Reveal from "./Reveal";

const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    annual: 0,
    blurb: "For exploring Flashh and building your first flows.",
    features: ["Up to 3 active workflows", "5 core app integrations", "Community support", "Basic templates"],
  },
  {
    name: "Pro",
    monthly: 19,
    annual: 15,
    blurb: "For individuals and teams automating real work.",
    features: ["Unlimited workflows", "40+ integrations", "Priority support", "Version history", "Advanced templates"],
    popular: true,
  },
  {
    name: "Scale",
    monthly: 49,
    annual: 39,
    blurb: "For teams that live and breathe automation.",
    features: ["Everything in Pro", "Team workspaces", "SSO & roles", "Audit logs", "Dedicated manager"],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="pricing" id="pricing">
      <Reveal>
        <p className="section__eyebrow">Pricing</p>
        <h2 className="section__title">Simple pricing that <span className="grad-text">scales with you</span></h2>
        <div className="pricing__toggle" role="group" aria-label="Billing period">
          <button className={!annual ? "is-active" : ""} onClick={() => setAnnual(false)}>Monthly</button>
          <button className={annual ? "is-active" : ""} onClick={() => setAnnual(true)}>Annual <span className="save">-20%</span></button>
        </div>
      </Reveal>

      <div className="pricing__grid">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <article className={`price-card ${p.popular ? "is-popular" : ""}`}>
              {p.popular && <span className="price-card__badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="price-card__blurb">{p.blurb}</p>
              <div className="price-card__amount">
                <span className="currency">$</span>
                <strong>{annual ? p.annual : p.monthly}</strong>
                <span className="per">/mo{annual ? " · billed yearly" : ""}</span>
              </div>
              <a href="#cta" className={`btn ${p.popular ? "btn--primary" : "btn--ghost"} btn--block`}>Choose {p.name}</a>
              <ul className="price-card__features">
                {p.features.map((f) => <li key={f}>✓ {f}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
