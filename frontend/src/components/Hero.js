import React from "react";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <span className="orb orb--one" />
        <span className="orb orb--two" />
        <span className="orb orb--three" />
        <span className="grid-overlay" />
      </div>

      <div className="hero__content">
        <Reveal>
          <a className="badge" href="#showcase">
            <span className="badge__dot" aria-hidden="true" /> New — Flashh Flows v2
          </a>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="hero__title">
            Describe your idea.<br />
            <span className="grad-text">Flashh builds the workflow.</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="hero__sub">
            Flashh AI turns a simple conversation into powerful automations. No code,
            no complex builders — just tell it what you want, and watch your idea
            become a working process in minutes.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="hero__actions">
            <a href="#cta" className="btn btn--primary btn--lg">Get started free</a>
            <a href="#showcase" className="btn btn--ghost btn--lg">See how it works</a>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <p className="hero__fineprint">Free forever plan · No credit card required · Set up in minutes</p>
        </Reveal>
      </div>

      <Reveal delay={200} className="hero__mock-wrap">
        <div className="mock" role="img" aria-label="Preview of the Flashh conversation-to-workflow builder">
          <div className="mock__top">
            <span className="mock__dot" /><span className="mock__dot" /><span className="mock__dot" />
            <span className="mock__bar" />
          </div>
          <div className="mock__body">
            <div className="chat chat--in">
              <span className="chat__avatar">F</span>
              <div className="chat__bubble">
                When a lead signs up, send them a welcome email and add them to the CRM.
              </div>
            </div>
            <div className="chat chat--out">
              <div className="chat__bubble chat__bubble--ai">
                <span className="chat__ping" /> Building your flow…
              </div>
            </div>
            <div className="flow">
              <div className="flow__node"><span>Trigger</span>New lead</div>
              <div className="flow__arrow">→</div>
              <div className="flow__node"><span>Action</span>Send email</div>
              <div className="flow__arrow">→</div>
              <div className="flow__node"><span>Action</span>Add to CRM</div>
            </div>
            <div className="mock__footer">
              <span className="mock__status">✓ Workflow ready — Inspect &amp; launch</span>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,64 C240,110 480,20 720,48 C960,76 1200,110 1440,56 L1440,120 L0,120 Z" fill="#0b1020" /></svg>
      </div>
    </section>
  );
}
