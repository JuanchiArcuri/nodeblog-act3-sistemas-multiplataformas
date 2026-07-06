import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">&lt;/&gt;</span>
          <span className="brand-text">NodeBlog</span>
        </NavLink>

        <button
          className={`nav-toggle ${open ? "is-open" : ""}`}
          aria-label="Abrir menú de navegación"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`main-nav ${open ? "is-open" : ""}`}>
          <ul>
            <li>
              <NavLink to="/" end onClick={closeMenu}>
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" onClick={closeMenu}>
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink to="/acerca" onClick={closeMenu}>
                Acerca de
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
