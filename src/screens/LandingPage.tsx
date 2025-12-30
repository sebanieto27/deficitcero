import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './LandingPage.css';

export const LandingPage = () => {
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      {/* HEADER */}
      <header className="landing-header">
        <div className="header-container">
          <div className="header-brand">
            <img src="/logo-deficit-cero.png" alt="Déficit Cero" className="header-logo" />
            <span className="header-name">Déficit Cero</span>
          </div>
          <nav className="header-nav">
            <button className="btn-login" onClick={() => navigate('/login')}>Iniciar sesión</button>
            <button className="btn-register" onClick={() => navigate('/registrar')}>Registrarse</button>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="hero-badge">
              <img src="/logo-deficit-cero.png" alt="Déficit Cero" className="badge-logo" />
              <span className="badge-text">Déficit Cero</span>
            </div>
            
            <h1 className="hero-title">
              Tus cuentas, <span className="highlight-green">sin relato</span>
            </h1>
            
            <p className="hero-subtitle">
              Visualizá ingresos y gastos en segundos y sabé exactamente dónde estás parado.
            </p>

            <div className="hero-cta">
              <button 
                className="btn-primary"
                onClick={() => navigate('/registrar')}
              >
                Empezar ahora
              </button>
              <button 
                className="btn-secondary"
                onClick={() => scrollToSection('como-funciona')}
              >
                Ver cómo funciona
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-icon">✓</span>
                <span className="stat-text">Gratis</span>
              </div>
              <div className="stat">
                <span className="stat-icon">🔒</span>
                <span className="stat-text">Seguro</span>
              </div>
              <div className="stat">
                <span className="stat-icon">⚡</span>
                <span className="stat-text">Simple</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="visual-card">
              <div className="visual-header">
                <span className="visual-title">Tu balance mensual</span>
              </div>
              <div className="visual-gauge">
                <div className="gauge-bar">
                  <div className="gauge-fill green" style={{ height: '60%' }}></div>
                </div>
                <div className="gauge-label">
                  <span className="amount green">$1.200.000</span>
                  <span className="label">Disponible</span>
                </div>
              </div>
              <div className="visual-breakdown">
                <div className="breakdown-item income">
                  <span className="icon">↑</span>
                  <span className="label">Ingresos</span>
                  <span className="amount">$2.000.000</span>
                </div>
                <div className="breakdown-item expense">
                  <span className="icon">↓</span>
                  <span className="label">Gastos</span>
                  <span className="amount">$800.000</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECCIÓN – ¿QUÉ ES DÉFICIT CERO? */}
      <section className="what-section">
        <div className="section-container">
          <motion.div
            className="section-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              La realidad de tus números, <span className="highlight">sin vueltas</span>
            </h2>
            <p className="section-text large">
              Déficit Cero te muestra lo que entra, lo que sale y lo que queda. 
              Sin tecnicismos, sin planillas infinitas, sin perder tiempo.
            </p>
            <p className="section-text">
              Enfocado en flujo de caja mensual. Porque lo que importa es saber 
              si llegás a fin de mes o no.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECCIÓN – CÓMO FUNCIONA */}
      <section id="como-funciona" className="how-section">
        <div className="section-container">
          <h2 className="section-title centered">Cómo funciona</h2>
          <p className="section-subtitle">Cuatro pasos. Nada más.</p>

          <div className="steps-grid">
            <motion.div
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="step-number">1</div>
              <div className="step-icon income">↑</div>
              <h3 className="step-title">Registrás tus ingresos</h3>
              <p className="step-text">
                Sueldo, trabajos extras, lo que sea. Un click y listo.
              </p>
            </motion.div>

            <motion.div
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="step-number">2</div>
              <div className="step-icon expense">↓</div>
              <h3 className="step-title">Anotás tus gastos</h3>
              <p className="step-text">
                Alquiler, comida, salidas. Todo lo que sale de tu bolsillo.
              </p>
            </motion.div>

            <motion.div
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="step-number">3</div>
              <div className="step-icon balance">⚖️</div>
              <h3 className="step-title">Ves el balance</h3>
              <p className="step-text">
                En tiempo real. Verde si sobra, rojo si falta. Claridad absoluta.
              </p>
            </motion.div>

            <motion.div
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="step-number">4</div>
              <div className="step-icon control">🎯</div>
              <h3 className="step-title">Tomás control</h3>
              <p className="step-text">
                Sabés exactamente si estás en superávit, equilibrio o déficit.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECCIÓN – VISUAL Y DIFERENCIAL */}
      <section className="visual-section">
        <div className="section-container">
          <motion.div
            className="visual-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              No es Excel. No es contabilidad.<br />
              <span className="highlight-green">Es una forma clara de ver tu plata.</span>
            </h2>
            
            <div className="features-list">
              <div className="feature">
                <span className="feature-icon">📊</span>
                <div className="feature-content">
                  <h4>Visual e inmediato</h4>
                  <p>Balance en forma de "balanza fiscal". Verde, amarillo o rojo. Sin interpretaciones.</p>
                </div>
              </div>
              
              <div className="feature">
                <span className="feature-icon">🗓️</span>
                <div className="feature-content">
                  <h4>Por mes</h4>
                  <p>Cada mes es independiente. Navegás entre meses y comparás cómo venís.</p>
                </div>
              </div>
              
              <div className="feature">
                <span className="feature-icon">⚡</span>
                <div className="feature-content">
                  <h4>Carga rápida</h4>
                  <p>Agregar un ingreso o gasto toma 5 segundos. Descripción, monto, listo.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECCIÓN – MENSAJES Y HUMOR */}
      <section className="messages-section">
        <div className="section-container">
          <h2 className="section-title centered">Te habla claro</h2>
          <p className="section-subtitle">
            Mensajes reales de la app. Con humor argentino, sin panfleto.
          </p>

          <div className="messages-grid">
            <motion.div
              className="message-card warning"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="message-icon">🟡</div>
              <p className="message-text">
                "Estás muy justo. Esto ya es equilibrio fiscal creativo."
              </p>
              <span className="message-context">Cuando te queda menos del 10%</span>
            </motion.div>

            <motion.div
              className="message-card caution"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="message-icon">🟡</div>
              <p className="message-text">
                "Déficit cero… por ahora."
              </p>
              <span className="message-context">Cuando estás en la cuerda floja</span>
            </motion.div>

            <motion.div
              className="message-card success"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="message-icon">🟢</div>
              <p className="message-text">
                "Con estos números, el ministro dormiría tranquilo."
              </p>
              <span className="message-context">Cuando te sobra plata</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECCIÓN – SEGURIDAD */}
      <section className="security-section">
        <div className="section-container">
          <motion.div
            className="security-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title centered">Tus datos son tuyos. Punto.</h2>
            
            <div className="security-features">
              <div className="security-item">
                <span className="security-icon">🔐</span>
                <h4>Cuenta personal</h4>
                <p>Nadie más ve tu información. Solo vos.</p>
              </div>
              
              <div className="security-item">
                <span className="security-icon">✉️</span>
                <h4>Login fácil</h4>
                <p>Email o Google. Elegís cómo entrás.</p>
              </div>
              
              <div className="security-item">
                <span className="security-icon">💾</span>
                <h4>Guardado automático</h4>
                <p>Todo se guarda por mes. No perdés nada.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="cta-section">
        <div className="section-container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta-title">Empezá a ordenar tus números hoy</h2>
            <p className="cta-text">Gratis. Sin tarjeta. Sin compromisos.</p>
            <button 
              className="btn-cta"
              onClick={() => navigate('/registrar')}
            >
              Crear mi cuenta ahora
            </button>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="footer-container">
          <div className="footer-brand">
            <img src="/logo-deficit-cero.png" alt="Déficit Cero" className="footer-logo" />
            <span className="footer-name">Déficit Cero</span>
          </div>
          <p className="footer-tagline">Menos verso, más números.</p>
          <p className="footer-year">© 2025 Déficit Cero</p>
        </div>
      </footer>
    </div>
  );
};
