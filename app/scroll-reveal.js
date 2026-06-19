"use client";

import { useEffect } from "react";

const revealSelector = [
  ".section-label",
  ".hero-meta",
  ".hero-copy > *",
  ".hero-visual",
  ".image-tile",
  ".problem-card",
  ".process-heading",
  ".process-item",
  ".compare-card",
  ".testimonial-feature blockquote",
  ".testimonial-meta",
  ".quote-card",
  ".story-grid > *",
  ".service-card",
  ".resource-card",
  ".values-grid article",
  ".timeline-grid article",
  ".benefit-list article",
  ".pill-list span",
  ".booking-card",
  ".booking-form",
  ".contact-methods a",
  ".footer-grid > *",
].join(",");

export default function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(revealSelector));

    elements.forEach((element, index) => {
      element.classList.add("reveal-item");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 8, 7) * 55}ms`);
    });

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}
