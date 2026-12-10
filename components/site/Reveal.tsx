"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Headings rise word by word out of a blur (the hero h1 letter by letter);
// blocks rise in groups, staggered by their place among siblings.
const SPLIT = ".h1, .h2";
const BLOCKS = [
  ".head-row__side",
  ".bento > *",
  ".step",
  ".number",
  ".audience__foot",
  ".audience__stack > *",
  ".faq__item",
  ".contact__copy",
  ".form-card",
  ".footer__cta",
  ".footer__grid > *",
  ".card-grid > *",
  ".story-media > *",
  ".page-hero__bottom",
  ".hero__bottom > *",
].join(",");

function split(el: HTMLElement, byLetter: boolean) {
  if (el.dataset.split) return;
  el.dataset.split = byLetter ? "letters" : "words";
  let i = 0;
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of (child.textContent ?? "").split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.append(" ");
            continue;
          }
          const word = document.createElement("span");
          word.className = "rv-word";
          if (byLetter) {
            for (const ch of part) {
              const l = document.createElement("span");
              l.className = "rv-unit";
              l.style.setProperty("--i", String(i++));
              l.textContent = ch;
              word.append(l);
            }
          } else {
            word.classList.add("rv-unit");
            word.style.setProperty("--i", String(i++));
            word.textContent = part;
          }
          frag.append(word);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    }
  };
  walk(el);
}

export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;

    const heads = [...document.querySelectorAll<HTMLElement>(SPLIT)];
    heads.forEach((h) => split(h, h.classList.contains("h1")));

    const blocks = [...document.querySelectorAll<HTMLElement>(BLOCKS)];
    blocks.forEach((b) => {
      const sibs = b.parentElement
        ? [...b.parentElement.children].filter((c) => c.matches(BLOCKS))
        : [];
      b.dataset.reveal = "";
      b.style.setProperty("--d", `${Math.max(0, sibs.indexOf(b)) * 90}ms`);
    });
    root.classList.add("rv-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    [...heads, ...blocks].forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
