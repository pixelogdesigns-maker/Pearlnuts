import { useLayoutEffect } from "react";
import type { RefObject } from "react";

/** Gap between one card and the next. */
const STAGGER_MS = 120;
/** When the first card starts, if the heading appears at the same moment. */
const CARDS_AFTER_HEADING_MS = 380;
/** How far the card tilts toward the pointer, at most, in degrees. Kept small on purpose. */
const MAX_TILT_DEG = 5;
/** How long a tapped card stays lifted on a touch screen. */
const TAP_HOLD_MS = 900;

/** Plays the icon's animation from the start. `delay` is in milliseconds. */
function playIcon(card: HTMLElement, delay: number) {
  const icon = card.querySelector<HTMLElement>(".why-icon");
  if (!icon) return;
  icon.style.setProperty("--why-id", `${delay}ms`);
  icon.classList.remove("is-playing");
  void icon.getBoundingClientRect(); // lets the browser see the class gone, so adding it again restarts the animation
  icon.classList.add("is-playing");
}

/**
 * The motion for the "Why choose PearlNuts?" section (the animations themselves are in WhyChoose.css).
 *
 * - Arms the section (`data-armed`), then reveals the heading block and each card once, when it scrolls into view.
 *   Cards that appear together follow one by one, 120ms apart, after the heading.
 * - Hover with a mouse: the card tilts gently toward the pointer. Hover also replays the icon.
 * - Touch: a tap lifts the card for a moment and replays the icon (there is no hover on a phone).
 * - Does nothing (so everything just stays visible and still) when the visitor asks for reduced motion,
 *   or when the browser has no IntersectionObserver, or if anything here throws.
 */
export function useWhyMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    if (typeof IntersectionObserver === "undefined" || typeof window.matchMedia !== "function") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const cleanups: Array<() => void> = [];
    const stop = () => {
      cleanups.splice(0).forEach((fn) => fn());
      section.removeAttribute("data-armed");
    };

    try {
      const head = section.querySelector<HTMLElement>("[data-why-head]");
      const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-why-card]"));
      const targets = (head ? [head, ...cards] : cards).filter(Boolean);
      let headShownAt: number | null = null;

      section.setAttribute("data-armed", "");
      cleanups.push(() => {
        [head, ...cards].forEach((el) => {
          el?.removeAttribute("data-in");
          el?.style.removeProperty("--why-d");
        });
        section.querySelectorAll(".why-icon").forEach((i) => i.classList.remove("is-playing"));
      });

      // 1. Reveal each piece once, when it scrolls into view.
      const io = new IntersectionObserver(
        (entries) => {
          const hits = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
          if (hits.length === 0) return;
          hits.sort((a, b) => targets.indexOf(a) - targets.indexOf(b));
          const now = performance.now();
          if (head && hits.includes(head)) headShownAt = now;
          // Cards wait for the heading, if it has only just appeared.
          const wait = headShownAt === null ? 0 : Math.max(0, CARDS_AFTER_HEADING_MS - (now - headShownAt));
          let k = 0;
          for (const el of hits) {
            io.unobserve(el);
            if (el === head) {
              el.setAttribute("data-in", "");
              continue;
            }
            const delay = Math.round(wait + k * STAGGER_MS);
            k += 1;
            el.style.setProperty("--why-d", `${delay}ms`);
            el.setAttribute("data-in", "");
            playIcon(el, delay + 350); // the icon plays just after its card has started to appear
          }
        },
        { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
      );
      targets.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());

      // 2 and 3. Hover (mouse) and tap (touch) on each card.
      for (const card of cards) {
        let lastPlay = 0;
        let tapTimer = 0;
        const replay = () => {
          const t = performance.now();
          if (t - lastPlay < 700) return; // a quick in-and-out should not restart it again and again
          lastPlay = t;
          playIcon(card, 0);
        };
        const tilt = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 (left edge) to 0.5 (right edge)
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty("--ry", `${(px * 2 * MAX_TILT_DEG).toFixed(2)}deg`); // the face turns toward the pointer
          card.style.setProperty("--rx", `${(-py * 2 * MAX_TILT_DEG).toFixed(2)}deg`);
        };
        const onEnter = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          replay();
          tilt(e);
        };
        const onMove = (e: PointerEvent) => {
          if (e.pointerType === "mouse") tilt(e);
        };
        const onLeave = () => {
          card.style.removeProperty("--rx");
          card.style.removeProperty("--ry");
        };
        const onDown = (e: PointerEvent) => {
          if (e.pointerType === "mouse") return;
          replay();
          card.classList.add("is-touched");
          window.clearTimeout(tapTimer);
          tapTimer = window.setTimeout(() => card.classList.remove("is-touched"), TAP_HOLD_MS);
        };
        card.addEventListener("pointerenter", onEnter);
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        card.addEventListener("pointerdown", onDown);
        cleanups.push(() => {
          card.removeEventListener("pointerenter", onEnter);
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
          card.removeEventListener("pointerdown", onDown);
          window.clearTimeout(tapTimer);
          card.classList.remove("is-touched");
          card.style.removeProperty("--rx");
          card.style.removeProperty("--ry");
        });
      }

      // If the visitor turns on "reduce motion" while the page is open, show everything at rest straight away.
      const onReduce = () => {
        if (reduce.matches) stop();
      };
      reduce.addEventListener("change", onReduce);
      cleanups.push(() => reduce.removeEventListener("change", onReduce));
    } catch {
      stop(); // if anything goes wrong, leave all the content visible and still
    }

    return stop;
  }, [root]);
}
