import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { FiEdit, FiSettings, FiHelpCircle, FiLogOut } from "react-icons/fi";

import "./SideBar3.css";
import "boxicons/css/boxicons.min.css";
import { useLanguage } from "../../../../Context/LanguageProvider";
import { translations } from "../../../../utilities/Translation";
import { useLocation } from "react-router-dom";
import Model from "../../Modal/Model";
import { Button } from "bootstrap";

// menuItems.js

export default function SideBar3({ addRoute }) {
  const { language, changeLanguage, setPageDirection } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";

  const [isClosed, setIsClosed] = useState(true);
  const [openMenus, setOpenMenus] = useState({});
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [newPath, setNewPath] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [menuItems, setMenuItems] = useState([
    {
      icon: "bx bx-grid-alt",
      label: "Dashboard",
      subItems: [
        { label: "Ecommerce", to: "/ecommerce" },
        { label: "analytics", to: "/analytics" },
        { label: "marketing", to: "/marketing" },
      ],
    },
  ]);
  const handleAddRoute = (e) => {
    e.preventDefault();
    if (newPath && newLabel) {
      addRoute(newPath, newLabel);
      setMenuItems((prev) => [
        ...prev,
        {
          icon: "bx bx-folder", // default icon
          label: newLabel,
          to: newPath,
        },
      ]);

      setNewPath("");
      setNewLabel("");
    }
  };

  const toggleSidebar = () => {
    setIsClosed((prev) => !prev);
  };

  const toggleSubMenu = (label) => {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <div className="main-container">
      {!isClosed && (
        <div
          className="sidebar-overlay d-md-none"
          onClick={() => setIsClosed(true)}
        ></div>
      )}
      <div className={`sidebar ${isClosed ? "close" : "open"}`}>
        {/* Logo */}
        <div className="logo-details  px-4 gap-3">
          <img
            src="https://react-demo.tailadmin.com/images/logo/logo-icon.svg"
            x
            alt=""
          />
          <span className="logo_name">TailAdmin</span>
          <button
            className="close-btn d-md-none"
            onClick={() => setIsClosed(true)}
          >
            <i className="bx bx-x"></i>
          </button>
        </div>

        {/* Menu List */}
        <ul className="nav-links">
          {menuItems.map((item, idx) => {
            return (
              <li
                key={idx}
                className={openMenus[item?.label] ? "showMenu" : ""}
              >
                {item?.subItems ? (
                  <div className="iocn-link">
                    <NavLink
                      to={item?.to || "#"}
                      // className={({ isActive }) =>
                      //   `nav-link ${isActive || isParentActive ? "active" : ""}`
                      // }
                    >
                      <i className={item?.icon}></i>
                      <span className={isRTL?"card-urdu link_name":"link_name"}>
                        {translations[language][item?.label] ?? item?.label}
                      </span>
                      <i
                        className="bx bxs-chevron-down arrow"
                        onClick={() => toggleSubMenu(item?.label)}
                      ></i>
                    </NavLink>
                  </div>
                ) : (
                  <NavLink
                    to={item?.to || "#"}
                    // className={({ isActive }) =>
                    //   `nav-link ${isActive ? "active" : ""}`
                    // }
                    className={isRTL ? "card-urdu" : ""}
                  >
                    <i className={item?.icon}></i>
                    <span className="link_name">{item?.label}</span>
                  </NavLink>
                )}

                {/* Sub Menu */}
                <ul className={`sub-menu ${!item?.subItems ? "blank" : ""}`}>
                  <li>
                    <NavLink className="link_name" to={item?.to || "#"}>
                      {item?.label}
                    </NavLink>
                  </li>
                  {item?.subItems &&
                    item?.subItems.map((sub, subIdx) => (
                      <li key={subIdx}>
                        <NavLink
                          to={sub?.to || "#"}
                          // className={({ isActive }) =>
                          //   `sub-link ${isActive ? "active" : ""}`
                          // }
                          className={isRTL ? "card-urdu" : ""}
                        >
                          {translations[language][sub?.label] || sub?.label}
                        </NavLink>
                      </li>
                    ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Top Bar */}
      <section className="home-section">
        <div className={`navbar ${isNavOpen ? "open" : ""}`}>
          <button className="menu-btn " onClick={toggleSidebar}>
            <i className={`bx ${isClosed ? "bx-menu" : "bx-x"}`}></i>
          </button>

          <div className="search-container">
            <i className="bx bx-search"></i>
            <input type="text" placeholder={translations[language].search} />
            <span className="shortcut">⌘K</span>
          </div>
          <div className="mobile-screen-logo">
            <img
              src="https://react-demo.tailadmin.com/images/logo/logo.svg"
              alt=""
            />
          </div>
          <div className={isRTL ? "left-actions" : "right-actions"}>
            {/* <div className="first-button">
              <button className="icon-btn" onClick={() => setIsModalOpen(true)}>
                <i className="bi bi-gear"></i>
              </button>
              <button className="icon-btn notification">
                <i className="bx bx-bell"></i>
                <span className="dot"></span>
              </button>
            </div> */}
            <div className="form-check form-switch form-switch-lg">
              <input
                className="form-check-input"
                type="checkbox"
                id="flexSwitchCheckDefaultXl"
                onChange={(e) => {
                  changeLanguage(e.target.checked ? "ur" : "en");
                  setPageDirection(e.target.checked ? "ur" : "en");
                }}
                defaultChecked={language === "ur"}
              />
              <label
                className="form-check-label text-dark"
                htmlFor="flexSwitchCheckDefaultXl"
              >
                {language === "en" ? "اردو" : "English"}
              </label>
            </div>
            <div className="dropdown">
              <a
                className="dropdown-toggle d-flex align-items-center"
                type="button"
                id="profileDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{ textDecoration: "none", color: "#333" }}
              >
                <img
                  src="https://i.pravatar.cc/150?img=5"
                  alt="Profile"
                  className="rounded-circle m-2"
                  width="36"
                  height="36"
                />
                <span>{translations[language].musharof}</span>
              </a>

              <ul
                className={
                  isRTL
                    ? "dropdown-menu rounded-4"
                    : "dropdown-menu dropdown-menu-end rounded-4"
                }
                aria-labelledby="profileDropdown"
                style={{ marginTop: 25, minWidth: "250px" }}
              >
                <li className="px-2 py-3">
                  <div className="fw-bold">
                    {translations[language].musharofChowdhury}
                  </div>
                  <div className="text-muted" style={{ fontSize: "0.85rem" }}>
                    randomuser@pimjo.com
                  </div>
                </li>
                <li className="px-2 py-2">
                  <a
                    className="dropdown-item d-flex align-items-center gap-3"
                    href="#"
                  >
                    <FiEdit size={16} />
                    {translations[language].editProfile}
                  </a>
                </li>
                <li className="px-2 py-2">
                  <a
                    className="dropdown-item d-flex align-items-center gap-3"
                    href="#"
                  >
                    <FiSettings size={16} />
                    {translations[language].accountSetting}
                  </a>
                </li>
                <li className="px-2 py-2">
                  <a
                    className="dropdown-item d-flex align-items-center gap-3"
                    href="#"
                  >
                    <FiHelpCircle size={16} />
                    {translations[language].support}
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li className="px-2 py-2">
                  <a
                    className="dropdown-item text-danger d-flex align-items-center gap-2"
                    href="#"
                  >
                    <FiLogOut size={16} />
                    {translations[language].signOut}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <button
            className="mobile-menu-toggle"
            onClick={() => setIsNavOpen((prev) => !prev)}
          >
            <i className="bx bx-dots-vertical-rounded"></i>
          </button>
        </div>
        <Model
          show={isModalOpen}
          handleClose={() => setIsModalOpen(false)}
          title="Add New Route"
          footerButtons={
            <>
              <button
                className="btn btn-danger"
                onClick={() => setIsModalOpen(false)}
              >
                {translations[language].close}
              </button>
              <button
                className="btn btn-success"
                type="submit"
                form="add-route-form"
              >
                {translations[language].save}
              </button>
            </>
          }
        >
          <form
            id="add-route-form"
            onSubmit={(e) => {
              handleAddRoute(e);
              setIsModalOpen(false);
            }}
          >
            <input
              type="text"
              placeholder="Path (e.g. /reports)"
              value={newPath}
              onChange={(e) => setNewPath(e.target.value)}
              className="form-control mb-3"
            />
            <input
              type="text"
              placeholder="Label (e.g. Reports)"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="form-control mb-3"
            />
          </form>
        </Model>
        <Outlet />
      </section>
    </div>
  );
}
