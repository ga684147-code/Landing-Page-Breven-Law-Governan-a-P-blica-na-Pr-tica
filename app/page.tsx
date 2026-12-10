import { ArrowUp, BookOpen, Check, ClipboardList, FileCheck2, GitBranch, Map, ScanSearch, ShieldAlert } from "lucide-react";
import { challenges, deliverables, offer } from "./content";
import { Header, Hero, ModuleTrail, PracticeGraphic, PurchaseLink, Reveal } from "./interactive";

const challengeIcons = [ScanSearch, ShieldAlert, FileCheck2, Map];
const deliverableIcons = [ClipboardList, ShieldAlert, FileCheck2, GitBranch, Map];

function checkoutUrl() {
  try {
    const url = new URL(process.env.COURSE_CHECKOUT_URL ?? "");
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export default function Page() {
  const checkout = checkoutUrl();

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <div className="container intro">
          <div className="intro-mark" aria-hidden><BookOpen size={23} /></div>
          <div><p><strong>Pare de apenas conhecer os requisitos. Aprenda a colocar a governança em prática.</strong></p><p>Aprenda a estruturar o diagnóstico, identificar e priorizar riscos, organizar mecanismos de governança e construir um plano de implantação de 90 dias.</p></div>
        </div>

        <section id="desafio" className="section challenge" aria-labelledby="challenge-title">
          <div className="container">
            <Reveal className="section-grid">
              <div><p className="eyebrow"><span /> O desafio</p><h2 id="challenge-title">Conhecer a norma é apenas o primeiro passo. <em>O desafio é implementá-la.</em></h2></div>
              <p>Você sabe que uma estrutura de governança precisa de planejamento, gestão de riscos, controles, integridade e monitoramento. Mas, na prática:</p>
            </Reveal>
            <div className="challenge-grid">
              {challenges.map((item, index) => {
                const Icon = challengeIcons[index];
                return <Reveal className="challenge-card" key={item.title} delay={index * 0.08}>
                  <div className="icon-tile"><Icon size={23} strokeWidth={1.65} aria-hidden /></div>
                  <h3>{item.title}</h3>
                  {item.questions.map(question => <p key={question}>{question}</p>)}
                </Reveal>;
              })}
            </div>
            <Reveal className="section-bottom">
              <div><p>A dificuldade não está apenas em entender o que a norma apresenta. Está em transformar os requisitos em uma sequência de ações executáveis.</p><p>O curso foi desenvolvido para ajudar você a percorrer esse caminho, da compreensão dos requisitos à aplicação prática.</p></div>
              <PurchaseLink secondary />
            </Reveal>
          </div>
        </section>

        <section id="modulos" className="section modules" aria-labelledby="modules-title">
          <div className="container">
            <Reveal className="section-grid">
              <div><p className="eyebrow"><span /> Conteúdo do curso</p><h2 id="modules-title">Da avaliação inicial à implementação: <em>um caminho estruturado para a governança pública</em></h2></div>
              <p>Ao longo de 6 módulos, você aprenderá a trabalhar os principais elementos da ABNT NBR 17265:2026 e acompanhará demonstrações práticas de sua aplicação.</p>
            </Reveal>
            <ModuleTrail />
            <div className="section-bottom"><p>Conteúdo objetivo, dividido em videoaulas curtas, para você estudar e avançar módulo por módulo.</p><PurchaseLink /></div>
          </div>
        </section>

        <section id="pratica" className="section practice" aria-labelledby="practice-title">
          <div className="container">
            <Reveal className="section-grid">
              <div><p className="eyebrow"><span /> Prática e entregáveis</p><h2 id="practice-title">Você não fica apenas na teoria. <em>Acompanha a implementação na prática.</em></h2></div>
              <p>Cada etapa combina a compreensão do requisito com demonstrações de como operacionalizá-lo na plataforma BrevenLaw. Ao longo da trilha prática, você desenvolverá atividades para construir entregáveis que podem orientar a implementação na sua organização.</p>
            </Reveal>
            <div className="practice-grid">
              <PracticeGraphic />
              <ol className="deliverables">
              {deliverables.map((item, index) => {
                const Icon = deliverableIcons[index];
                return <li key={item.title}><Reveal delay={index * 0.06}>
                  <div className="icon-tile"><Icon size={20} strokeWidth={1.65} aria-hidden /></div>
                  <div><h3>{item.title}</h3><p>{item.description}</p></div>
                </Reveal></li>;
              })}
              </ol>
            </div>
            <Reveal className="section-bottom">
              <p>O objetivo é que você termine o curso com mais do que conhecimento: tenha aprendido a estruturar os instrumentos necessários para avançar na governança pública.</p>
              <PurchaseLink secondary />
            </Reveal>
          </div>
        </section>

        <section id="inscricao" className="section offer" aria-labelledby="offer-title">
          <div className="container offer-grid">
            <Reveal className="offer-copy">
              <p className="eyebrow"><span /> Governança pública na prática</p>
              <h2 id="offer-title">Prepare-se para transformar os requisitos de governança <em>em ações concretas.</em></h2>
              <p>Uma capacitação desenvolvida para quem precisa compreender a ABNT NBR 17265:2026 e avançar da teoria para a implementação.</p>
              <p><strong>Aprenda no seu ritmo e avance com um direcionamento prático.</strong></p>
              <p>Capacite-se para compreender os requisitos, organizar prioridades, estruturar instrumentos e contribuir para uma governança pública mais sistemática, documentada e orientada a resultados.</p>
              <p>Não espere que a implementação comece sem planejamento. Prepare-se para conduzi-la com método.</p>
            </Reveal>
            <Reveal className="offer-card" delay={0.08}>
              <h3>O que você recebe</h3>
              <ul>{offer.map(item => <li key={item}><Check size={17} strokeWidth={2.2} aria-hidden /><span>{item}</span></li>)}</ul>
              {checkout ? <PurchaseLink href={checkout} /> : <div className="checkout-pending"><button className="button" disabled type="button">Adquirir o curso</button><p>Link de inscrição ainda indisponível.</p></div>}
              <p className="certificate">Certificado de conclusão de curso de capacitação sobre a ABNT NBR 17265:2026. O curso não constitui certificação na norma nem atesta conformidade da organização participante.</p>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-row">
          <a className="brand" href="#inicio" aria-label="BrevenLaw — início">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brevenlaw.png" width="330" height="82" alt="BrevenLaw" />
          </a>
          <p>Governança Pública na Prática <span>·</span> ABNT NBR 17265:2026</p>
          <a className="text-link" href="#inicio">Voltar ao topo <ArrowUp size={16} aria-hidden /></a>
        </div>
      </footer>
    </>
  );
}
