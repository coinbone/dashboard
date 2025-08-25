import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const SideBarItem = ({ icon, label, subItems = [], to }) => {
  const [open, setOpen] = useState(false);

  const toggleSubMenu = () => setOpen((prev) => !prev);

  return (
    <li className={`sidebar-item ${open ? "showMenu" : ""}`}>
      {subItems.length > 0 ? (
        <div className="icon-link">
          <NavLink
            to={subItems.to ?? "/"}
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            {icon && <i className={icon}></i>}
            <span className="link_name">{subItems.label}</span>
          </NavLink>
          <i className="bx bxs-chevron-down arrow" onClick={toggleSubMenu}></i>
        </div>
      ) : (
        <NavLink
          to={to ?? "/"}
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          {icon && <i className={icon}></i>}
          <span className="link_name">{label}</span>
        </NavLink>
      )}

      {subItems.length > 0 && (
        <ul className={`sub-menu ${open ? "showMenu" : ""}`}>
          {subItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.to ?? "/"}
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default SideBarItem;
