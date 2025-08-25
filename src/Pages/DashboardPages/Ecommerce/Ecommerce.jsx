import React from "react";
import "./Ecommerce.css";
import { FaDollarSign, FaUsers } from "react-icons/fa";
import Card from "../../../Components/DashBoard Component/Card/Card";
import MonthlyTargetCard from "../../../Components/DashBoard Component/Card/MonthlyTargetCard/MonthlyTargetCard";
import BarChartCard from "../../../Components/DashBoard Component/Card/BarChartCard/BarChartCard";
import AreaChartCard from "../../../Components/DashBoard Component/Card/AreaChartCard/AreaChartCard";
import CustomerDemographicCard from "../../../Components/DashBoard Component/Card/DemographicCard/CustomersDemographicCard";
import RecentOrdersCard from "../../../Components/DashBoard Component/Card/RecentOrderCard/RecentOrdersCards";
import { translations } from "../../../utilities/Translation";
import { useLanguage } from "../../../Context/LanguageProvider";

function Ecommerce() {
  const isRTL = document.documentElement.dir === "rtl";
  const { language } = useLanguage();

  return (
      <div className="containers  px-md-4">
        <div className="body-container">
          <div className="row g-3 ">
            {/* Left Column (Cards + BarChart) */}
            <div className="col-12 col-lg-8">
              <div className="row g-3">
                {/* Stats Cards */}
                <div className="col-12 col-sm-6">
                  <Card
                    title="Customers"
                    value="3,782"
                    percentage="11.01"
                    icon={FaUsers}
                    trend="up"
                    color="success"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <Card
                    title="Revenue"
                    value="$45,210"
                    percentage="4.75"
                    icon={FaDollarSign}
                    trend="down"
                    color="danger"
                  />
                </div>

                {/* Bar Chart below cards */}
                <div className="col-12">
                  <BarChartCard
                    title={translations[language].monthlySale}
                    data={[
                      { name: "Jan", sales: 200 },
                      { name: "Feb", sales: 300 },
                      { name: "Mar", sales: 400 },
                      { name: "Apr", sales: 500 },
                      { name: "May", sales: 600 },
                      { name: "Jun", sales: 700 },
                      { name: "Jul", sales: 800 },
                      { name: "Aug", sales: 900 },
                      { name: "Sep", sales: 1000 },
                      { name: "Oct", sales: 1200 },
                      { name: "Nov", sales: 1300 },
                      { name: "Dec", sales: 1400 },
                    ]}
                    xKey="name"
                    dataKey="sales"
                    barColor="#4c6ef5"
                    tooltipLabel="Sales"
                    height={isRTL ? 287 : 230}
                  />
                </div>
              </div>
            </div>

            {/* Right Column (Monthly Target) */}
            <div className="col-12 col-lg-4">
              <MonthlyTargetCard />
            </div>
          </div>

          {/* Full Width Area Chart */}
          <div className="row g-3 mt-1">
            <div className="col-12">
              <AreaChartCard title="Statistics" />
            </div>
          </div>

          {/* Bottom Row: Demographics + Orders */}
          <div className="row g-3 mt-1">
            <div className="col-12 col-lg-6">
              <CustomerDemographicCard />
            </div>
            <div className="col-12 col-lg-6">
              <RecentOrdersCard />
            </div>
          </div>
        </div>
      </div>
  );
}

export default Ecommerce;
