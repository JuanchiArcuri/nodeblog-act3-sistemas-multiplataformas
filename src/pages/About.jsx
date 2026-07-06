import "./About.css";

function About() {
  return (
    <section className="about-page">
      <div className="container about-inner">
        <span className="eyebrow">Acerca de</span>
        <h1>Sobre este proyecto</h1>
        <p>
          NodeBlog es una aplicación web multiplataforma desarrollada como
          trabajo práctico de la materia Desarrollo Web. Combina una
          página de bienvenida, un blog con contenido dinámico traído por
          Axios, y un diseño responsive construido con React, React
          Router y Bootstrap.
        </p>
        <div className="about-grid">
          <div className="about-card">
            <h3>Objetivo</h3>
            <p>
              Aplicar de forma práctica conceptos de HTML, CSS (Flexbox,
              Grid, positioning, media queries) y JavaScript (AJAX) en un
              proyecto real con múltiples vistas.
            </p>
          </div>
          <div className="about-card">
            <h3>Stack técnico</h3>
            <p>
              React + Vite, React Router para la navegación entre
              páginas, Axios para el consumo de datos, y Bootstrap para
              utilidades responsive.
            </p>
          </div>
          <div className="about-card">
            <h3>Compatibilidad</h3>
            <p>
              Probado en Chrome, Firefox y Edge, en resoluciones de
              celular, tablet y escritorio, gracias a un layout mobile
              first.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
