import React from "react";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="cta__bg" aria-hidden="true">
        <span className="cta__orb cta__orb--one" />
        <span className="cta__orb cta__orb--two" />
      </div>
      <div className="cta__content">
        <Reveal>
          <h2 className="cta__title">Your next idea is one <span className="grad-text">conversation away.</span></h2>
          <p className="cta__sub">Bring the next workflow you'd build out loud. Flashh will turn it into reality — starting free.</p>
          <div className="cta__actions">
            <a href="#top" className="btn btn--primary btn--lg">Start building free</a>
            <a href="#faq" className="btn btn--ghost btn--lg">Talk to us</a>
          </div>
          <p className="cta__note">No credit card · Cancel anytime</p>
        </Reveal>
      </div>
    </section>
  );
}
