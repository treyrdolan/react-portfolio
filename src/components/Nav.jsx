import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  textDecoration: "none",
  fontWeight: isActive ? 700 : 500,
  opacity: isActive ? 1 : 0.85,
});

export default function Nav() {
  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" style={{ textDecoration: "none" }}>
          <span className="logo">Trey Dolan</span>
        </NavLink>

        <nav className="nav">
          <NavLink to="/about" style={linkStyle}>About</NavLink>
          <NavLink to="/projects" style={linkStyle}>Projects</NavLink>
          <NavLink to="/gallery" style={linkStyle}>Gallery</NavLink>
          <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
