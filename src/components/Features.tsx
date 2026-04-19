const features = [
  {
    icon: "🎚️",
    title: "Mixer de sons ambientes",
    desc: "Dezenas de sons (chuva, oceano, floresta, ruído branco) combinados com controle individual de volume.",
  },
  {
    icon: "🌬️",
    title: "Respiração guiada",
    desc: "7 técnicas (4-7-8, Box Breathing, Coerência Cardíaca e mais) com animações fluidas e haptics.",
  },
  {
    icon: "💾",
    title: "Salve suas mixagens",
    desc: "Crie mixes personalizados, salve com um nome e compartilhe por link.",
  },
  {
    icon: "🔒",
    title: "Privacidade primeiro",
    desc: "Use o app sem cadastro (anônimo). Seus dados ficam com você, conforme a LGPD.",
  },
  {
    icon: "📊",
    title: "Estatísticas e conquistas",
    desc: "Acompanhe seu tempo de prática, streak diário e conquistas progressivas.",
  },
  {
    icon: "🌙",
    title: "Timer de sleep",
    desc: "Durma com som ambiente e automação de volume que desliga sozinho.",
  },
];

export default function Features() {
  return (
    <section id="features">
      <div className="container">
        <div className="section-label">Recursos</div>
        <h2 className="section-title">Tudo que você precisa para desacelerar.</h2>
        <p className="section-desc">
          Pensado para ser simples, bonito e que funcione offline quando a internet some.
        </p>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
