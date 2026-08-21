import React from "react";

const COLUMNS = [
  { title: "Product", links: ["Features", "How it works", "Integrations", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
  { title: "Resources", links: ["Docs", "Templates", "Community", "Status", "API"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <a className="footer__brand" href="#top">
          <span className="footer__logo" aria-hidden="true">⚡</span> Flashh AI
        </a>
        <p>Describe your idea. Flashh builds the workflow.</p>
      </div>
      <div className="footer__cols">
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h4>{col.title}</h4>
            {col.links.map((l) => <a key={l} href="#top">{l}</a>)}
          </nav>
        ))}
      </div>
      <div className="footer__bottom">
        <span>© 2026 Flashh AI. Made with care.</span>
        <div className="footer__social">
          <a href="#top" aria-label="X">𝕏</a>
          <a href="#top" aria-label="LinkedIn">in</a>
          <a href="#top" aria-label="GitHub">GH</a>
        </div>
      </div>
    </footer>
  );
}
