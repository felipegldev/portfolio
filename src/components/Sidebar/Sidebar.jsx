import "./Sidebar.css";
import OtterIcon from "../OtterIcon/OtterIcon";

/* MENU Y SUS OPCIONES */
const menuItems = [
  { id: "home", label: "Inicio" },
  { id: "about", label: "Sobre mí" },
  { id: "skills", label: "Habilidades" },
  { id: "work", label: "Proyectos" },
  { id: "contact", label: "Contacto" },
];

function Sidebar({ activeSection, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <OtterIcon className="sidebar-otter" />

        <h2>Portfolio</h2>
        <span>Analista Programador</span>
      </div>

      {/* NAVEGACIÓN DE LA BARRA LATERAL */}
      <nav className="sidebar-navigation">
        {menuItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`sidebar-link ${
              activeSection === item.id ? "active" : ""
            }`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="sidebar-link-indicator" />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* FOOTER DE LA BARRA LATERAL */}
      <div className="sidebar-footer">
        <span>© 2026</span>
        <span>Developed by me</span>
      </div>
    </aside>
  );
}

export default Sidebar;
