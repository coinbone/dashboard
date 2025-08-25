import React, { useState } from "react";
import NavBar from "../NavBar/NavBar";
import SideBar from "../DashBoard Component/SideBar/SideBar";
import "./Dashboard.css";
import { FaDollarSign, FaUsers } from "react-icons/fa";
import Card from "../DashBoard Component/Card/Card";

function DashBoard(children) {
  const isRTL = document.documentElement.dir === "rtl";
  const [showSideBar, setShowSideBar] = useState(false);
  const toggleSidebar = () => setShowSideBar((prev) => !prev);

  return (
    <div className=" main">
      <div className={`sidebar-wrapper ${showSideBar ? "open" : "collapsed"}`}>
        <SideBar collapsed={!showSideBar} />
      </div>

      <div className="containers">
        <NavBar onToggleSidebar={toggleSidebar} />
        

        {/* <div className=" mt-4">
          <div className="row g-3">
            <div className="col-md-4">
              <Card
                title="Customers"
                value="3,782"
                percentage="11.01"
                icon={FaUsers}
                trend="up"
                color="success"
              />
            </div>
            <div className="col-md-4">
              <Card
                title="Revenue"
                value="$45,210"
                percentage="4.75"
                icon={FaDollarSign}
                trend="down"
                color="danger"
              />
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default DashBoard;
