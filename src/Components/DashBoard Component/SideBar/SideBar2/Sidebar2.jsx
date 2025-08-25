import React from "react";

import './Sidebar2.css'
function Sidebar2() {
  return (
    <div className="sidebar_content text-dark">
      <div className="sidebar-container">
        <div className="nav-option option1">
          <i className="bi bi-grid"></i>
          <h5 className="">Dashboard</h5>
        </div>
        <div className="nav-option option1">
          <i className="bi bi-grid"></i>
          <h5>AI Assistant</h5>
        </div>
        <div className="nav-option option1">
          <i className="bi bi-grid"></i>
          <h5>E-commerce</h5>
        </div>
        <div className="nav-option option1">
          <i className="bi bi-grid"></i>
          <h5>Complaint</h5>
        </div>
      </div>
    </div>
  );
}

export default Sidebar2;
