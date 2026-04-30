import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --bg: #050810;
    --surface: #0a0f1e;
    --card: #0d1526;
    --blue: #2b7fff;
    --blue-dim: #1a4fa0;
    --blue-glow: rgba(43,127,255,0.15);
    --green: #38c172;
    --text: #e8edf5;
    --muted: #4a6fa5;
    --border: #1a2a4a;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  html, body {
    width: 100%;
    overflow-x: hidden;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
  }

  .wma-site {
    min-height: 100vh;
    background: var(--bg);
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    overflow-x: hidden;
  }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.2rem 2rem;
    background: rgba(5,8,16,0.85);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
  }

  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem; font-weight: 800;
    color: #fff; letter-spacing: 4px;
  }

  .nav-logo span { color: var(--blue); }

  .nav-links { display: flex; gap: 2.5rem; list-style: none; }
  .nav-links a {
    color: var(--muted); text-decoration: none;
    font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--text); }

  .nav-cta {
    background: var(--blue); color: #fff;
    border: none; padding: 0.6rem 1.4rem;
    border-radius: 4px; font-size: 0.85rem;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    font-weight: 500; letter-spacing: 0.5px;
    transition: opacity 0.2s;
  }
  .nav-cta:hover { opacity: 0.85; }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    padding: 8rem 2rem 4rem;
    position: relative; overflow: hidden;
  }

  .hero-bg {
    position: absolute; inset: 0; pointer-events: none;
  }

  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(43,127,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(43,127,255,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  .hero-glow {
    position: absolute; top: 20%; right: 10%;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(43,127,255,0.12) 0%, transparent 70%);
    border-radius: 50%;
  }

  .hero-content { position: relative; z-index: 1; max-width: 680px; text-align: center; margin: 0 auto; }

  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--blue-glow); border: 1px solid var(--blue-dim);
    padding: 0.4rem 1rem; border-radius: 20px;
    font-size: 0.78rem; color: var(--blue); letter-spacing: 1px;
    text-transform: uppercase; margin-bottom: 2rem;
    margin-left: auto; margin-right: auto;
  }

  .hero-badge-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--green);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(1.3); }
  }

  .hero h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.8rem, 5vw, 4.5rem);
    font-weight: 800; line-height: 1.1;
    margin-bottom: 1.5rem;
  }

  .hero h1 em {
    font-style: normal; color: var(--blue);
    position: relative;
  }

  .hero p {
    font-size: 1.1rem; color: var(--muted);
    line-height: 1.7; margin-bottom: 2.5rem;
    max-width: 520px; margin-left: auto; margin-right: auto;
  }

  .hero-actions { display: flex; gap: 1rem; align-items: center; justify-content: center; }

  .btn-primary {
    background: var(--blue); color: #fff;
    border: none; padding: 0.9rem 2rem;
    border-radius: 6px; font-size: 0.95rem;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    font-weight: 500; transition: all 0.2s;
  }
  .btn-primary:hover { background: #3d8bff; transform: translateY(-1px); }

  .btn-ghost {
    background: transparent; color: var(--text);
    border: 1px solid var(--border); padding: 0.9rem 2rem;
    border-radius: 6px; font-size: 0.95rem;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }
  .btn-ghost:hover { border-color: var(--blue); color: var(--blue); }

  /* STATS STRIP */
  .stats-strip {
    display: grid; grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--surface);
  }

  .stat-item {
    padding: 2rem;
    border-right: 1px solid var(--border);
    text-align: center;
  }
  .stat-item:last-child { border-right: none; }

  .stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 2.2rem; font-weight: 800;
    color: var(--blue); display: block;
  }

  .stat-label {
    font-size: 0.8rem; color: var(--muted);
    letter-spacing: 1px; text-transform: uppercase;
    margin-top: 0.3rem;
  }

  /* SERVICES */
  .section {
    padding: 6rem 2rem;
    text-align: center;
  }

  .section-label {
    font-size: 0.75rem; color: var(--blue);
    letter-spacing: 3px; text-transform: uppercase;
    margin-bottom: 1rem;
    text-align: center;
  }

  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2rem, 3vw, 2.8rem);
    font-weight: 800; margin-bottom: 3rem;
    max-width: 500px;
    text-align: center;
    margin-left: auto;
    margin-right: auto;
  }

  .services-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 1.5px; background: var(--border);
    border: 1px solid var(--border);
  }

  .service-card {
    background: var(--card);
    padding: 2.5rem;
    transition: background 0.2s;
    position: relative; overflow: hidden;
  }

  .service-card:hover { background: #101d35; }

  .service-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px; background: var(--blue);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.3s;
  }

  .service-card:hover::before { transform: scaleX(1); }

  .service-icon {
    width: 44px; height: 44px;
    background: var(--blue-glow); border: 1px solid var(--blue-dim);
    border-radius: 10px; display: flex;
    align-items: center; justify-content: center;
    font-size: 1.2rem; margin-bottom: 1.5rem;
  }

  .service-card h3 {
    font-family: 'Syne', sans-serif;
    font-size: 1.15rem; font-weight: 700;
    margin-bottom: 0.8rem;
  }

  .service-card p {
    font-size: 0.9rem; color: var(--muted);
    line-height: 1.6;
  }

  /* RESULTS */
  .results-section {
    padding: 6rem 2rem;
    background: var(--surface);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    text-align: center;
  }

  .results-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem; margin-top: 3rem;
  }

  .result-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px; padding: 2rem;
    position: relative;
  }

  .result-tag {
    font-size: 0.72rem; color: var(--muted);
    text-transform: uppercase; letter-spacing: 1px;
    margin-bottom: 1rem;
  }

  .result-metric {
    font-family: 'Syne', sans-serif;
    font-size: 2.8rem; font-weight: 800;
    color: var(--blue); line-height: 1;
    margin-bottom: 0.4rem;
  }

  .result-desc {
    font-size: 0.85rem; color: var(--green);
    margin-bottom: 1rem;
  }

  .result-bar {
    height: 4px; background: var(--border);
    border-radius: 2px; overflow: hidden;
  }

  .result-bar-fill {
    height: 100%; background: var(--blue);
    border-radius: 2px;
    animation: fillBar 1.5s ease-out forwards;
  }

  @keyframes fillBar {
    from { width: 0%; }
  }

  /* PROCESS */
  .process-section { padding: 6rem 2rem; text-align: center; }

  .process-steps {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 0; margin-top: 3rem;
    position: relative;
  }

  .process-steps::before {
    content: '';
    position: absolute; top: 28px; left: 12%; right: 12%;
    height: 1px; background: var(--border);
  }

  .process-step { text-align: center; padding: 0 1rem; }

  .step-num {
    width: 56px; height: 56px;
    background: var(--card); border: 1px solid var(--blue);
    border-radius: 50%; display: flex;
    align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem; font-weight: 700; color: var(--blue);
    margin: 0 auto 1.5rem;
    position: relative; z-index: 1;
    background: var(--bg);
  }

  .process-step h4 {
    font-family: 'Syne', sans-serif;
    font-size: 1rem; font-weight: 700;
    margin-bottom: 0.5rem;
  }

  .process-step p { font-size: 0.85rem; color: var(--muted); line-height: 1.5; }

  /* OFFRE GRATUITE */
  .offer-section {
    padding: 6rem 2rem;
    background: var(--surface);
    border-top: 1px solid var(--border);
  }

  .offer-card {
    max-width: 700px; margin: 0 auto;
    background: var(--card);
    border: 1px solid var(--blue-dim);
    border-radius: 16px; padding: 3rem;
    text-align: center; position: relative;
    overflow: hidden;
  }

  .offer-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--blue), transparent);
  }

  .offer-badge {
    display: inline-block;
    background: rgba(56,193,114,0.1);
    border: 1px solid var(--green);
    color: var(--green); padding: 0.3rem 1rem;
    border-radius: 20px; font-size: 0.78rem;
    letter-spacing: 1px; text-transform: uppercase;
    margin-bottom: 1.5rem;
  }

  .offer-card h2 {
    font-family: 'Syne', sans-serif;
    font-size: 2rem; font-weight: 800;
    margin-bottom: 1rem;
  }

  .offer-card p { color: var(--muted); line-height: 1.7; margin-bottom: 2rem; }

  .offer-features {
    display: flex; justify-content: center; gap: 2rem;
    margin-bottom: 2rem; flex-wrap: wrap;
  }

  .offer-feature {
    display: flex; align-items: center; gap: 0.5rem;
    font-size: 0.9rem;
  }

  .offer-feature-dot { color: var(--green); font-size: 1rem; }

  /* CTA FINAL */
  .cta-section {
    padding: 6rem 2rem;
    text-align: center;
    position: relative; overflow: hidden;
  }

  .cta-glow {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 600px; height: 300px;
    background: radial-gradient(ellipse, rgba(43,127,255,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .cta-section h2 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2rem, 4vw, 3.5rem);
    font-weight: 800; margin-bottom: 1rem;
    position: relative;
  }

  .cta-section p {
    color: var(--muted); font-size: 1.05rem;
    margin-bottom: 2.5rem; position: relative;
  }

  /* FOOTER */
  footer {
    padding: 2rem;
    border-top: 1px solid var(--border);
    display: flex; justify-content: space-between; align-items: center;
    background: var(--surface);
  }

  .footer-logo {
    font-family: 'Syne', sans-serif;
    font-size: 1.2rem; font-weight: 800;
    letter-spacing: 4px;
  }

  .footer-logo span { color: var(--blue); }

  footer p { font-size: 0.8rem; color: var(--muted); }

  /* CONTACT FORM */
  .contact-form {
    display: flex; flex-direction: column; gap: 1rem;
    max-width: 500px; margin: 2rem auto 0;
  }

  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

  .form-input {
    background: var(--surface); border: 1px solid var(--border);
    color: var(--text); padding: 0.8rem 1rem;
    border-radius: 6px; font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem; transition: border-color 0.2s;
    width: 100%;
  }

  .form-input:focus { outline: none; border-color: var(--blue); }
  .form-input::placeholder { color: var(--muted); }

  @media (max-width: 768px) {
    nav { padding: 1rem 1.5rem; }
    .nav-links { display: none; }
    .hero { padding: 6rem 1.5rem 3rem; }
    .section, .results-section, .process-section, .offer-section, .cta-section { padding: 4rem 1.5rem; }
    .stats-strip { grid-template-columns: repeat(2, 1fr); }
    .services-grid, .results-grid { grid-template-columns: 1fr; }
    .process-steps { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
    .process-steps::before { display: none; }
    footer { flex-direction: column; gap: 1rem; text-align: center; }
    .form-row { grid-template-columns: 1fr; }
  }
`;

const services = [
  { icon: "🎯", title: "Campagnes de génération de leads", desc: "Formulaires ciblés qui capturent des prospects qualifiés directement sur Facebook et Instagram." },
  { icon: "🛍️", title: "Publicités de vente directe", desc: "Campagnes conversion optimisées pour transformer chaque franc dépensé en chiffre d'affaires réel." },
  { icon: "📈", title: "Optimisation & scaling", desc: "Analyse continue, tests A/B et scaling des campagnes performantes pour maximiser votre ROI." },
  { icon: "👁️", title: "Notoriété & visibilité", desc: "Touchez des milliers de clients potentiels à Cotonou et dans toute l'Afrique de l'Ouest." },
  { icon: "🔁", title: "Retargeting client", desc: "Reciblez vos visiteurs et anciens clients pour un coût d'acquisition jusqu'à 3x plus bas." },
  { icon: "📊", title: "Reporting & transparence", desc: "Tableaux de bord clairs avec vos métriques clés chaque semaine — sans jargon inutile." },
];

const results = [
  { tag: "Boutique mode · Cotonou", metric: "+340%", desc: "↑ Ventes en 30 jours", fill: "85%" },
  { tag: "Restaurant · Cotonou", metric: "x4.8", desc: "↑ ROAS obtenu", fill: "92%" },
  { tag: "Clinique · Cotonou", metric: "612", desc: "↑ Leads en 3 semaines", fill: "78%" },
];

const steps = [
  { num: "01", title: "Audit gratuit", desc: "Analyse de votre page et de vos objectifs business en 15 minutes." },
  { num: "02", title: "Stratégie", desc: "Création de la campagne, des visuels et du ciblage adapté à votre secteur." },
  { num: "03", title: "Lancement", desc: "Mise en ligne des campagnes et suivi quotidien des performances." },
  { num: "04", title: "Optimisation", desc: "Ajustements continus pour améliorer les résultats chaque semaine." },
];

export default function WMASite() {
  const [formData, setFormData] = useState({ name: "", business: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");

  const handleSubmit = () => {
    if (formData.name && formData.email) setSubmitted(true);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="wma-site">

        {/* NAV */}
        <nav>
          <div className="nav-logo">W<span>M</span>A</div>
          <ul className="nav-links">
            {["accueil", "services", "resultats", "processus", "contact"].map(s => (
              <li key={s}><a href="#" onClick={e => { e.preventDefault(); scrollTo(s); }}>{s}</a></li>
            ))}
          </ul>
          <button className="nav-cta" onClick={() => scrollTo("contact")}>7 jours gratuits →</button>
        </nav>

        {/* HERO */}
        <section className="hero" id="accueil">
          <div className="hero-bg">
            <div className="hero-grid" />
            <div className="hero-glow" />
          </div>
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Spécialiste Facebook Ads · Cotonou, Bénin
            </div>
            <h1>
              Transformez votre page Facebook en <em>machine à clients</em>
            </h1>
            <p>
              WMA gère vos publicités Facebook et Instagram pour générer des leads qualifiés,
              augmenter vos ventes et maximiser votre retour sur investissement — sans vous occuper de rien.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => scrollTo("contact")}>
                Démarrer 7 jours gratuits
              </button>
              <button className="btn-ghost" onClick={() => scrollTo("resultats")}>
                Voir nos résultats →
              </button>
            </div>
          </div>
        </section>

        {/* STATS */}
        <div className="stats-strip">
          {[
            { num: "1.2M+", label: "Personnes touchées" },
            { num: "87K+", label: "Clics générés" },
            { num: "8.2%", label: "CTR moyen" },
            { num: "-42%", label: "Coût par lead" },
          ].map((s, i) => (
            <div className="stat-item" key={i}>
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* SERVICES */}
        <section className="section" id="services">
          <div className="section-label">Ce que nous faisons</div>
          <h2 className="section-title">Des campagnes qui génèrent des résultats mesurables</h2>
          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card" key={i}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RESULTS */}
        <section className="results-section" id="resultats">
          <div className="section-label">Résultats clients</div>
          <h2 className="section-title">Des chiffres concrets, pas des promesses</h2>
          <div className="results-grid">
            {results.map((r, i) => (
              <div className="result-card" key={i}>
                <div className="result-tag">{r.tag}</div>
                <div className="result-metric">{r.metric}</div>
                <div className="result-desc">{r.desc}</div>
                <div className="result-bar">
                  <div className="result-bar-fill" style={{ width: r.fill }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="process-section" id="processus">
          <div className="section-label">Comment ça marche</div>
          <h2 className="section-title">Simple, rapide et efficace</h2>
          <div className="process-steps">
            {steps.map((s, i) => (
              <div className="process-step" key={i}>
                <div className="step-num">{s.num}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OFFRE GRATUITE */}
        <section className="offer-section">
          <div className="offer-card">
            <div className="offer-badge">✦ Offre de lancement</div>
            <h2>7 jours de gestion publicitaire offerts</h2>
            <p>
              Nous gérons vos campagnes Facebook Ads gratuitement pendant 7 jours.
              Vous fournissez le budget pub, nous faisons le reste. Aucun engagement, aucun risque.
            </p>
            <div className="offer-features">
              {["Stratégie incluse", "Visuels créés", "Suivi quotidien", "Rapport final"].map((f, i) => (
                <div className="offer-feature" key={i}>
                  <span className="offer-feature-dot">✓</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => scrollTo("contact")}>
              Réclamer mon offre gratuite →
            </button>
          </div>
        </section>

        {/* CTA / CONTACT */}
        <section className="cta-section" id="contact">
          <div className="cta-glow" />
          <div className="section-label">Contact</div>
          <h2>Prêt à booster votre business ?</h2>
          <p>Laissez vos coordonnées, nous vous répondons sous 24h.</p>

          {!submitted ? (
            <div className="contact-form">
              <div className="form-row">
                <input className="form-input" placeholder="Votre nom" value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })} />
                <input className="form-input" placeholder="Nom du business" value={formData.business}
                  onChange={e => setFormData({ ...formData, business: e.target.value })} />
              </div>
              <div className="form-row">
                <input className="form-input" placeholder="Email" value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })} />
                <input className="form-input" placeholder="WhatsApp" value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <button className="btn-primary" onClick={handleSubmit} style={{ width: "100%", padding: "1rem" }}>
                Envoyer ma demande →
              </button>
            </div>
          ) : (
            <div style={{ marginTop: "2rem", padding: "2rem", background: "rgba(56,193,114,0.1)", border: "1px solid #38c172", borderRadius: "12px", display: "inline-block" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>✓</div>
              <p style={{ color: "#38c172", fontWeight: 500 }}>Demande envoyée ! Nous vous contactons sous 24h.</p>
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer>
          <div className="footer-logo">W<span>M</span>A</div>
          <p>© 2026 WMA · Spécialiste Facebook Ads · Cotonou, Bénin</p>
          <p style={{ fontSize: "0.8rem", color: "var(--muted)" }}>contact via WhatsApp</p>
        </footer>

      </div>
    </>
  );
}