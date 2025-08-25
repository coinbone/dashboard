import React from "react";
import Card from "../../../Components/DashBoard Component/Card/Card";
import BarChartCard from "../../../Components/DashBoard Component/Card/BarChartCard/BarChartCard";
import MonthlyTargetCard from "../../../Components/DashBoard Component/Card/MonthlyTargetCard/MonthlyTargetCard";
import CustomersDemographicCard from "../../../Components/DashBoard Component/Card/DemographicCard/CustomersDemographicCard";
import RecentOrdersCard from "../../../Components/DashBoard Component/Card/RecentOrderCard/RecentOrdersCards";
import AreaChartCard from "../../../Components/DashBoard Component/Card/AreaChartCard/AreaChartCard";
import { FaDollarSign, FaUsers } from "react-icons/fa";
import TopChannelsCard from "../../../Components/DashBoard Component/Card/TopChannalCard.jsx/TopChannelsCard";
import TopPagesCard from "../../../Components/DashBoard Component/Card/TopPageCard/TopPagesCard";
import ActiveUserCard from "../../../Components/DashBoard Component/Card/ActiveUserCard/ActiveUserCard";
import { translations } from "../../../utilities/Translation";
import { useLanguage } from "../../../Context/LanguageProvider";
import StatsCard from "../../../Components/DashBoard Component/Card/StatsCard/StatsCard";

function Analytics() {
  const { language } = useLanguage();
  return (
    <div className="containers">
      <div className="row g-3">
        <div className="col-lg-3 col-md-6 col-sm-6 col-12">
          <StatsCard
            title={translations[language]?.uniqueVisitor || "Unique Visitor"}
            value="24.7K"
            change="+20%"
            comparison={translations[language]?.comparison || "Vs last month"}
            positive={true}
          />
        </div>
        <div className=" col-lg-3 col-md-6 col-sm-6 col-12">
          <StatsCard
            title={translations[language]?.totalPageViews || "Total Page Views"}
            value="55.9K"
            change="+4%"
            comparison={translations[language]?.comparison || "Vs last month"}
            positive={true}
          />
        </div>
        <div className=" col-lg-3 col-md-6 col-sm-6 col-12">
          <StatsCard
            title={translations[language]?.bounceRate || "Bounce Rate"}
            value="54%"
            change="-1.59%"
            comparison={translations[language]?.comparison || "Vs last month"}
            positive={false}
          />
        </div>
        <div className=" col-lg-3 col-md-6 col-sm-6 col-12">
          <StatsCard
            title={translations[language].visitDuration || "Visit Duration"}
            value="2m 35s"
            change="+7%"
            comparison={translations[language]?.comparison || "Vs last month"}
            positive={true}
          />
        </div>

        {/* Bar Chart below the cards */}
        <div className="col-12">
          <BarChartCard
            title={translations[language].analytics}
            data={[
              { period: "1", revenue: 12000 },
              { period: "2", revenue: 18000 },
              { period: "3", revenue: 15000 },
              { period: "4", revenue: 15000 },
              { period: "5", revenue: 15000 },
              { period: "6", revenue: 15000 },
              { period: "7", revenue: 15000 },
              { period: "8", revenue: 15000 },
              { period: "9", revenue: 15000 },
              { period: "10", revenue: 15000 },
              { period: "11", revenue: 15000 },
              { period: "12", revenue: 15000 },
              { period: "13", revenue: 15000 },
              { period: "14", revenue: 15000 },
              { period: "15", revenue: 15000 },
              // { period: "16", revenue: 15000 },
              // { period: "17", revenue: 15000 },
              // { period: "18", revenue: 15000 },
              // { period: "19", revenue: 15000 },
              // { period: "20", revenue: 15000 },
              // { period: "21", revenue: 15000 },
              // { period: "22", revenue: 15000 },
              // { period: "23", revenue: 15000 },
              // { period: "24", revenue: 15000 },
              // { period: "25", revenue: 15000 },
              // { period: "26", revenue: 15000 },
              // { period: "27", revenue: 15000 },
              // { period: "28", revenue: 15000 },
              // { period: "29", revenue: 15000 },
              // { period: "30", revenue: 15000 },
            ]}
            xKey="period"
            dataKey="revenue"
            barColor="#4c6ef5"
            tooltipLabel="Revenue"
            height={300}
            filterButton={true}
            verticalDot={false}
            subHeading={translations[language].analyticsDescription}
          />
        </div>

        {/* Right Column */}
        {/* <div className="col-md-4 col-12">
              <MonthlyTargetCard />
            </div> */}
      </div>
      <div className="row g-3">
        <div className="col-lg-4 col-md-6 col-12">
          <TopChannelsCard />
        </div>
        <div className="col-lg-4 col-md-6 col-12">
          <TopPagesCard />
        </div>
        <div className="col-lg-4 col-md-12 col-12">
          <ActiveUserCard />
        </div>
      </div>
      <div className="row g-3 mt-4">
        <div className="col-md-6 col-12">
          <CustomersDemographicCard />
        </div>
        <div className="col-md-6 col-12">
          <RecentOrdersCard />
        </div>
      </div>
    </div>
  );
}

export default Analytics;
