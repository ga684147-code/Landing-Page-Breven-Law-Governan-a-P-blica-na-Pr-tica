"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Layers3, Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { modules } from "./content";

const links = [
  { href: "#desafio", label: "O desafio" },
  { href: "#modulos", label: "Módulos" },
  { href: "#pratica", label: "Na prática" },
  { href: "#inscricao", label: "Inscrição" },
];

export function PurchaseLink({ href = "#inscricao", secondary = false, icon }: { href?: string; secondary?: boolean; icon?: ReactNode }) {
  return <a className={secondary ? "button button-outline" : "button"} href={href}>Adquirir o curso {icon ?? <ArrowUpRight size={17} aria-hidden />}</a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menu.current?.focus();
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header ref={header} className="header" data-compact={compact}>
      <div className="header-inner">
        <a className="brand" href="#inicio" aria-label="BrevenLaw — início" onClick={() => setOpen(false)}>
          {/* This local image is the original BrevenLaw wordmark. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brevenlaw.png" width="330" height="82" alt="BrevenLaw" />
        </a>
        <nav aria-label="Navegação principal" className="desktop-nav">
          {links.slice(0, 3).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="header-cta" href="#inscricao" onClick={() => setOpen(false)}>Adquirir o curso <ArrowUpRight size={15} aria-hidden /></a>
          <button ref={menu} type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu-principal" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={21} aria-hidden /> : <Menu size={21} aria-hidden />}
          </button>
        </div>
        <nav aria-label="Menu de seções" className="menu" id="menu-principal" hidden={!open}>
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowRight size={17} aria-hidden /></a>)}
        </nav>
      </div>
    </header>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ "--reveal": "1" }}
      viewport={{ once: true, amount: 0.18 }}
      style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
      data-reveal=""
    >{children}</motion.div>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="hero-stage" aria-labelledby="hero-title">
      <div className="hero">
        <div className="hero-light" aria-hidden />
        <div className="hero-line" aria-hidden />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Governança pública na prática</p>
            <h1 id="hero-title">Sua instituição precisa avançar na governança. <em>Você precisa saber por onde começar.</em></h1>
            <p className="hero-description">Conheça um método prático para implementar os requisitos da <strong>ABNT NBR 17265:2026</strong>, transformando conceitos de governança, gestão de riscos, liderança, integridade e controle em ações concretas, documentos e evidências.</p>
            <div className="hero-actions"><PurchaseLink /><a className="text-link" href="#modulos">Ver os módulos <ArrowDown size={16} aria-hidden /></a></div>
            <p className="hero-format">Curso online <i /> Aulas curtas <i /> Aplicação prática <i /> Acesso autoinstrucional</p>
          </div>
        </div>
        <a className="scroll-cue" href="#desafio"><span>Role para explorar</span><ArrowDown size={15} aria-hidden /></a>
      </div>
    </section>
  );
}

export function ModuleTrail() {
  const panel = useRef<HTMLDivElement>(null);
  const preferred = useRef<MediaQueryList | null>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start 88px", "end end"] });

  useEffect(() => {
    preferred.current = matchMedia("(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)");
  }, []);

  useMotionValueEvent(scrollYProgress, "change", value => {
    if (preferred.current?.matches) setActive(Math.max(0, Math.min(modules.length - 1, Math.round(value * (modules.length - 1)))));
  });

  function select(index: number) {
    setActive(index);
    const block = panel.current;
    if (!block || !preferred.current?.matches) return;
    const start = block.getBoundingClientRect().top + window.scrollY - 88;
    const span = block.offsetHeight - window.innerHeight + 88;
    window.scrollTo({ top: start + span * index / (modules.length - 1), behavior: "smooth" });
  }

  return (
    <div ref={panel} className="module-run">
      <div className="module-pinned">
        <ol className="module-list">
          {modules.map((module, index) => (
            <li key={module.title}>
              <button type="button" aria-pressed={active === index} aria-controls="module-visual" onClick={() => select(index)}>
                <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{module.title}</span><ArrowRight size={17} aria-hidden />
              </button>
              <h3 className="module-mobile-title"><span className="module-number">{String(index + 1).padStart(2, "0")}</span>{module.title}</h3>
              <p className="module-description">{module.description}</p>
            </li>
          ))}
        </ol>
        <div className="module-visual" id="module-visual">
          {modules.map((module, index) => (
            <div className="module-sheet" key={module.title} data-current={active === index} aria-hidden={active !== index}>
              <div className="module-sheet-top"><Layers3 size={20} aria-hidden /><span>Módulo {index + 1} / {modules.length}</span></div>
              <span className="sheet-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <ul>{module.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
