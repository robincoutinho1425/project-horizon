import { useState } from "react";
import { navItems } from "./navItems";
import "./Sidebar.css";

function Sidebar() {
  const [activeId, setActiveId] = useState<string>(navItems[0]?.id ?? "");

  return (
    <nav className="sidebar" aria-label="Primary navigation">
      <ul className="sidebar__list">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={
                item.id === activeId
                  ? "sidebar__link sidebar__link--active"
                  : "sidebar__link"
              }
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;