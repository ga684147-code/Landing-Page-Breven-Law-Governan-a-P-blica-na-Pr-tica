import { deliverables } from "./content";
import { PurchaseLink } from "./interactive";

const cards = [
  { index: 0, icon: "diagnostico" },
  { index: 4, icon: "plano" },
  { index: 2, icon: "documento" },
  { index: 1, icon: "riscos" },
  { index: 3, icon: "canais" },
];

export function Practice() {
  return (
    <section id="pratica" className="practice" aria-labelledby="practice-title">
      <div className="container practice-content">
        <div className="practice-intro">
          <p className="eyebrow"><span /> Prática e entregáveis</p>
          <h2 id="practice-title">
            Você não fica apenas na teoria.{" "}
            <em>Acompanha a implementação na prática.</em>
          </h2>
          <p className="practice-description">
            Cada etapa combina a compreensão do requisito com demonstrações de como operacionalizá-lo na plataforma BrevenLaw. Ao longo da trilha prática, você desenvolverá atividades para construir entregáveis que podem orientar a implementação na sua organização.
          </p>
        </div>

        <div className="practice-cards">
          <ul className="practice-grid" aria-label="Entregáveis do curso">
            {cards.map(({ index, icon }) => {
              const item = deliverables[index];
              return (
                <li className="practice-card" key={icon}>
                  <span className="icon-tile">
                    <img src={`/pratica/${icon}.svg`} width="20" height="20" alt="" />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="practice-outcome">
            <strong>O objetivo é que você termine o curso com mais do que conhecimento:</strong>{" "}
            tenha aprendido a estruturar os instrumentos necessários para avançar na governança pública.
          </p>
        </div>

        <div className="practice-cta">
          <PurchaseLink icon={<img src="/pratica/seta.svg" width="17" height="17" alt="" />} />
        </div>
      </div>
    </section>
  );
}
