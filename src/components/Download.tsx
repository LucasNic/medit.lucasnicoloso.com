export default function Download() {
  return (
    <section id="download">
      <div className="container">
        <div className="download-box">
          <h2 className="download-title">Baixe o MediT e comece agora.</h2>
          <p className="download-desc">
            Disponível para iOS e Android. Funciona offline depois do primeiro download.
          </p>
          <div className="store-buttons">
            <a
              href="#"
              className="store-btn"
              aria-label="Em breve na App Store"
              onClick={(e) => e.preventDefault()}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <span>
                <small>Em breve</small>
                App Store
              </span>
            </a>
            <a
              href="#"
              className="store-btn"
              aria-label="Em breve no Google Play"
              onClick={(e) => e.preventDefault()}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 20.5V3.5c0-.88.39-1.67 1-2.2l11.4 10.7L3 22.7c-.61-.53-1-1.32-1-2.2m17 .5-4.5-2.6 3-3 3.5 2a1.5 1.5 0 0 1 0 2.6l-2 1m-6-5.4L3.35 21.44 14.7 10.07l-.2-.08 1.5 1.4-.5.2z"/>
              </svg>
              <span>
                <small>Em breve</small>
                Google Play
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
