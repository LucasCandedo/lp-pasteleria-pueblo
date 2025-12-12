import "./Header.css";
import logo from "../assets/logo.png";

export const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="Pasteleria Pueblo Logo" className="logo-image" />
        <span className="logo-text">Pasteleria Pueblo</span>
      </div>
      <nav className="menu">
        <ul className="menu-list">
          <li className="menu-item">
            <a href="#inicio" className="menu-link">
              Inicio
            </a>
          </li>
          <li className="menu-item">
            <a href="#productos" className="menu-link">
              Productos
            </a>
          </li>
          <li className="menu-item">
            <a href="#locales" className="menu-link">
              Locales
            </a>
          </li>
          <li className="menu-item">
            <a href="" className="menu-button">
              Ordenar ahora
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
