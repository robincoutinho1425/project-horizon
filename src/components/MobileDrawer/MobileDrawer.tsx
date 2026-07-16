import { useState } from "react";
import { navItems } from "../Sidebar/navItems";
import "./MobileDrawer.css";

function MobileDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="drawer-toggle"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        ☰
      </button>

      {isOpen && (
        <div className="drawer-overlay" onClick={() => setIsOpen(false)}>
          <div
            className="drawer-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="drawer-close"
              aria-label="Close navigation menu"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
            <ul className="drawer-panel__list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button type="button" className="drawer-panel__link">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileDrawer;