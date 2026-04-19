const techniques = [
  { pattern: "4-7-8", name: "Deep Sleep", desc: "Acalma o sistema nervoso e induz ao sono." },
  { pattern: "4-4-4-4", name: "Square Breathing", desc: "Foco e redução de ansiedade em minutos." },
  { pattern: "5-5", name: "Heart Coherence", desc: "Sincroniza respiração e batimentos cardíacos." },
  { pattern: "4-4-6-2", name: "Quick Relief", desc: "Alívio rápido em momentos de estresse." },
  { pattern: "2-2", name: "Awakening", desc: "Energiza o corpo e desperta a mente." },
  { pattern: "4-6", name: "Ocean Breath", desc: "Respiração longa para relaxamento profundo." },
  { pattern: "4-8", name: "Deep Sigh", desc: "Libera tensão com exalação alongada." },
];

export default function Techniques() {
  return (
    <section id="techniques">
      <div className="container">
        <div className="section-label">Respiração</div>
        <h2 className="section-title">7 técnicas guiadas.</h2>
        <p className="section-desc">
          Siga ciclos visuais com haptics sincronizados. Inspire, segure, expire — no seu ritmo.
        </p>
        <div className="techniques-grid">
          {techniques.map((t) => (
            <div className="tech-card" key={t.name}>
              <div className="tech-pattern">{t.pattern}</div>
              <div className="tech-name">{t.name}</div>
              <div className="tech-desc">{t.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
