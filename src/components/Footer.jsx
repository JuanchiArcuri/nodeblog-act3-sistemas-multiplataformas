import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h3 className="footer-brand">&lt;/&gt; NodeBlog</h3>
          <p>
            Proyecto académico: aplicación web multiplataforma construida con
            React, React Router, Axios y Bootstrap.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navegación</h4>
          <ul>
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
            <li>
              <Link to="/acerca">Acerca de</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Tecnologías</h4>
          <ul className="tech-list">
            <li>React + Vite</li>
            <li>React Router</li>
            <li>Axios</li>
            <li>Bootstrap 5</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contacto</h4>
          <p>Trabajo práctico — Desarrollo Web</p>
          <p>Universidad · 2026</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} NodeBlog. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
