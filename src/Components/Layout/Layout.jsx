import React, { useState } from "react";
import NavBar from "../NavBar/NavBar";
import SideBar3 from "../DashBoard Component/SideBar/SideBar3/SideBar3";

export default function DashboardLayout() {
  const [isSidebarClosed, setIsSidebarClosed] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarClosed((prev) => !prev);
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <SideBar3 isClosed={isSidebarClosed} />

      {/* Home Section */}
      <section className={`home-section ${isSidebarClosed ? "collapsed" : ""}`}>
        {/* NavBar */}
        <NavBar onToggleSidebar={toggleSidebar} />

        {/* Page Content */}
        <div className="home-content-area p-3">
          <h1>Welcome to the Dashboard</h1>
          <p>This is your main content area.</p>
        </div>
      </section>
    </div>
  );
}
