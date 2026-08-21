import React, { useEffect, useRef, useState } from "react";

// Scroll-reveal wrapper using IntersectionObserver with stagger support.
export default function Reveal({ children, delay = 0, as: Tag = "div", className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }),
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = prefersReduced ? undefined : { transitionDelay: `${delay}ms` };
  return (
    <Tag ref={ref} className={`reveal ${shown ? "is-visible" : ""} ${className}`} style={style}>
      {children}
    </Tag>
  );
}
