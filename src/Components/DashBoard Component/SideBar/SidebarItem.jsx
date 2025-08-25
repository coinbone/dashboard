import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./SideBar.css";

export default function SidebarItem({ item, collapsed }) {
  const [open, setOpen] = useState(false);
  const hasChildren = item?.childrens && item?.childrens.length > 0;

  const renderTitle = () => (
    <>
      {item?.icon && (
        <i
          className={item?.icon}
          style={{ fontSize: collapsed ? "1.5rem" : "1.2rem" }}
        ></i>
      )}
      {!collapsed && <span className="button-title">{item?.title}</span>}
    </>
  );

  if (hasChildren) {
    return (
      <div>
        <div className={open ? "sidebar-item open" : "sidebar-item"}>
          <div className="sidebar-title">
            <button
              onClick={() => setOpen(!open)}
              className={open ? "active" : ""}
              title={collapsed ? item?.title : ""}
            >
              <span className="button-content">{renderTitle()}</span>
              {!collapsed && (
                <span className="toggle-icon">
                  <i className="bi-chevron-down toggle-btn"></i>
                </span>
              )}
            </button>
          </div>
          {!collapsed && (
            <div className="sidebar-content">
              {item?.childrens.map((child, index) => (
                <SidebarItem key={index} item={child} collapsed={collapsed} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
  console.log("path");
  return (
    <div>
    <NavLink
      to={item?.path || "/"}
      className={({ isActive }) =>
        `sidebar-item plain ${isActive ? "active" : ""}`
      }
      title={collapsed ? item?.title : ""}
    >
      {renderTitle()}
    </NavLink>
   
    </div>
    // <button
    //   className="sidebar-item plain"
    //   onClick={() => {
    //     if (item.path) {
    //       window.location.href = item.path;
    //     }
    //   }}
    //   title={collapsed ? item.title : ""}
    // >
      
    //   {renderTitle()}
    // </button>
  );
}
