import { useNavigate } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Trabajo práctico · Desarrollo Web</span>
            <h1>
              Bienvenido a <span className="highlight">NodeBlog</span>
            </h1>
            <p>
              Una aplicación web multiplataforma construida con React,
              React Router y Axios, con un blog responsive listo para
              teléfonos, tablets y escritorio.
            </p>
            <button
              className="btn-cta"
              onClick={() => navigate("/blog")}
            >
              Ingresar al sitio
              <span className="btn-arrow">→</span>
            </button>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="floating-card card-1">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
              <div className="card-line"></div>
              <div className="card-line short"></div>
              <div className="card-line shorter"></div>
            </div>
            <div className="floating-card card-2">
              <div className="mini-img"></div>
              <div className="card-line short"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">¿Qué vas a encontrar?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Multiplataforma</h3>
              <p>
                Diseño responsive con media queries, Flexbox y Grid, probado
                en celulares, tablets y notebooks.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Datos en tiempo real</h3>
              <p>
                Los artículos del blog se consumen desde una API externa
                usando Axios, sin recargar la página (AJAX).
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Interfaz moderna</h3>
              <p>
                Componentes reutilizables de React combinados con
                Bootstrap para una experiencia prolija e intuitiva.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Welcome;
