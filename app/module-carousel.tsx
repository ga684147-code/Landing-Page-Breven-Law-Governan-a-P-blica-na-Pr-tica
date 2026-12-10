"use client";

import { ArrowLeft, ArrowRight, CalendarDays, Eye, ScanSearch, ScrollText, ShieldAlert, UsersRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { modules } from "./content";

export const moduleIcons = [ScrollText, ScanSearch, ShieldAlert, UsersRound, Eye, CalendarDays];

const stickyTop = 76;

export function ModuleCarousel() {
  const run = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = run.current;
    const panel = pin.current;
    const track = viewport.current;
    if (!section || !panel || !track) return;

    const motion = matchMedia("(max-width: 760px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;

    const syncPosition = () => {
      frame = 0;
      if (section.dataset.pinned !== "true") return;
      const distance = stickyTop - section.getBoundingClientRect().top;
      const travel = track.scrollWidth - track.clientWidth;
      track.scrollLeft = Math.max(0, Math.min(travel, distance));
    };

    const onPageScroll = () => {
      if (!frame && section.dataset.pinned === "true") frame = requestAnimationFrame(syncPosition);
    };

    const measure = () => {
      const travel = track.scrollWidth - track.clientWidth;
      const fits = panel.offsetHeight + stickyTop + 12 <= window.innerHeight;
      if (motion.matches && fits && travel > 0) {
        section.style.setProperty("--module-run-height", `${panel.offsetHeight + travel}px`);
        section.dataset.pinned = "true";
        onPageScroll();
      } else {
        section.dataset.pinned = "false";
        section.style.removeProperty("--module-run-height");
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onPageScroll, { passive: true });
    motion.addEventListener("change", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onPageScroll);
      motion.removeEventListener("change", measure);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function syncActive() {
    const track = viewport.current;
    if (!track) return;
    const step = (track.scrollWidth - track.clientWidth) / (modules.length - 1);
    if (step > 0) setActive(Math.round(track.scrollLeft / step));
  }

  function move(index: number) {
    const section = run.current;
    const track = viewport.current;
    if (!section || !track) return;
    const travel = track.scrollWidth - track.clientWidth;
    const left = travel * index / (modules.length - 1);
    if (section.dataset.pinned === "true") {
      const start = window.scrollY + section.getBoundingClientRect().top - stickyTop;
      window.scrollTo({ top: start + left, behavior: "smooth" });
    } else {
      track.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }

  return (
    <div className="module-mobile-run" ref={run}>
      <div className="module-mobile-pin" ref={pin} role="region" aria-label="Carrossel com os seis módulos do curso">
        <ol className="module-mobile-track" ref={viewport} onScroll={syncActive}>
          {modules.map((module, index) => {
            const Icon = moduleIcons[index];
            return (
              <li className="module-mobile-card" key={module.title}>
                <div className="module-mobile-card-top">
                  <span className="module-mobile-icon"><Icon size={22} strokeWidth={1.75} aria-hidden /></span>
                  <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </li>
            );
          })}
        </ol>
        <div className="module-mobile-controls">
          <button type="button" aria-label="Módulo anterior" disabled={active === 0} onClick={() => move(active - 1)}><ArrowLeft size={19} aria-hidden /></button>
          <span aria-live="polite">Módulo {active + 1} de {modules.length}</span>
          <button type="button" aria-label="Próximo módulo" disabled={active === modules.length - 1} onClick={() => move(active + 1)}><ArrowRight size={19} aria-hidden /></button>
        </div>
      </div>
    </div>
  );
}
