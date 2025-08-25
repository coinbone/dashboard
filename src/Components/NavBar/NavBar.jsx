import React from "react";
import { translations } from "../../utilities/Translation";
import { useLanguage } from "../../Context/LanguageProvider";
import "./NavBar.css";
import { BsMoon } from "react-icons/bs";
import { GoBell } from "react-icons/go";
import "bootstrap/dist/js/bootstrap.js";
import { FiEdit, FiSettings, FiHelpCircle, FiLogOut } from "react-icons/fi";
import Sidebar2 from "../DashBoard Component/SideBar/SideBar2/Sidebar2";

function NavBar({ onToggleSidebar }) {
  const { language, changeLanguage, setPageDirection } = useLanguage();

  return (
    <div>
      <nav
        className="navbar navbar-expand-lg text-bg-white border-bottom px-3"
        style={{ minHeight: "80px" }}
      >
        <button className="btn btn-outline-primary" onClick={onToggleSidebar}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            fill="currentColor"
            className="bi bi-list"
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
            />
          </svg>
        </button>

        <div className="container-fluid">
          {/* Toggler */}
          {/* <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button> */}

          {/* Search */}
          <form className="d-none d-lg-flex ">
            <div className="input-group">
              <input
                type="text"
                className="form-control "
                style={{ width: "400px", padding: "12px 20px" }}
                placeholder="Search"
                aria-label="Username"
                aria-describedby="basic-addon1"
              />
              <span className="input-group-text" id="basic-addon1">
                @
              </span>
            </div>
          </form>

          {/* Collapsible Content */}
          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarSupportedContent"
          >
            <div className="d-flex align-items-center flex-wrap gap-3 mt-3 mt-lg-0">
              {/* Moon Icon */}
              <button
                className="border border-dark-subtle rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: "40px", height: "40px" }}
              >
                <BsMoon size={20} />
              </button>

              {/* Bell Icon */}
              <button
                className="border border-dark-subtle rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: "40px", height: "40px" }}
              >
                <GoBell size={20} />
              </button>

              {/* Language Toggle */}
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
                  className="form-check-label"
                  htmlFor="flexSwitchCheckDefaultXl"
                >
                  {language === "en" ? "اردو" : "English"}
                </label>
              </div>

              {/* Profile Dropdown */}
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
                    className="rounded-circle me-2"
                    width="36"
                    height="36"
                  />
                  <span>Musharof</span>
                </a>

                <ul
                  className="dropdown-menu dropdown-menu-end rounded-4"
                  aria-labelledby="profileDropdown"
                  style={{ marginTop: 25, minWidth: "250px" }}
                >
                  <li className="px-2 py-3">
                    <div className="fw-bold">Musharof Chowdhury</div>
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
                      Edit profile
                    </a>
                  </li>
                  <li className="px-2 py-2">
                    <a
                      className="dropdown-item d-flex align-items-center gap-3"
                      href="#"
                    >
                      <FiSettings size={16} />
                      Account settings
                    </a>
                  </li>
                  <li className="px-2 py-2">
                    <a
                      className="dropdown-item d-flex align-items-center gap-3"
                      href="#"
                    >
                      <FiHelpCircle size={16} />
                      Support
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
                      Sign out
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* <Sidebar2 /> */}
    </div>
  );
}

export default NavBar;
