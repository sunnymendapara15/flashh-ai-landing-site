import React from "react";
import Reveal from "./Reveal";

const TESTIMONIALS = [
  {
    quote: "I described one workflow in plain English and had it live that afternoon. Flashh didn't just save time — it changed how our whole ops team thinks.",
    name: "Aisha Rahman",
    role: "Head of Operations, Brightline",
    avatar: "AR",
  },
  {
    quote: "I'm not technical at all, yet I've automated my entire client onboarding. Flashh speaks my language. It honestly feels like magic.",
    name: "Tom Kessler",
    role: "Freelance Designer",
    avatar: "TK",
  },
  {
    quote: "As an engineer, I was skeptical. Now it's my fast lane for boring integrations. Fewer tools to wire, more time building the real stuff.",
    name: "Priya Nair",
    role: "Staff Engineer, Lumen",
    avatar: "PN",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <Reveal>
        <p className="section__eyebrow">Loved by makers</p>
        <h2 className="section__title">Don't take our word for it</h2>
      </Reveal>
      <div className="testimonials__grid">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 110}>
            <figure className="testimonial-card">
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">{t.avatar}</span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
