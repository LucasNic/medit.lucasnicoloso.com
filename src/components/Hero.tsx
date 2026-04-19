export default function Hero() {
  return (
    <section id="hero">
      <div className="container">
        <div className="hero-eyebrow">🧘 Meditação · Sons · Respiração</div>
        <h1 className="hero-title">
          Silêncio que cabe no
          <br />
          <span className="accent">seu bolso.</span>
        </h1>
        <p className="hero-desc">
          MediT combina um mixer de sons ambientes, respiração guiada e meditações
          em um só app. Crie suas próprias trilhas para focar, relaxar ou dormir.
        </p>
        <div className="hero-actions">
          <a href="#download" className="btn-primary">
            Baixar o app
          </a>
          <a href="#features" className="btn-outline">
            Ver recursos
          </a>
        </div>
      </div>
    </section>
  );
}
