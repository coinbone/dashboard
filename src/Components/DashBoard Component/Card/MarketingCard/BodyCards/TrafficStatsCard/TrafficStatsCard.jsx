import React, { useState } from "react";
import "./TrafficStatsCard.css";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import MiniAreaChart from "./MiniAreaChart";
import { translations } from "../../../../../../utilities/Translation";
import { useLanguage } from "../../../../../../Context/LanguageProvider";

const statsData = {
  Monthly: [
    {
      label: "newSubscriber",
      value: "567K",
      change: "+3.85%",
      positive: true,
      description: "thenlastWeek",
      chartColor: "#27ae60",
    },
    {
      label: "conversionRate",
      value: "276K",
      change: "-5.39%",
      positive: false,
      description: "thenlastWeek",
      chartColor: "#e74c3c",
    },
    {
      label: "pageBounceRate",
      value: "285",
      change: "+12.74%",
      positive: true,
      description: "thenlastWeek",
      chartColor: "#27ae60",
    },
  ],
};

function TrafficStatsCard() {
  const isRTL = document.documentElement.dir === "rtl";
  const { language } = useLanguage();
  const [filter, setFilter] = useState("annually");

  const [activeTab, setActiveTab] = useState("Monthly");
  const filters = ["monthly", "quarterly", "annually"];
  const idx = filters.indexOf(filter);
  const logicalIdx = isRTL ? filters.length - 1 - idx : idx;
  return (
    <div className="traffic-card">
      <div className="traffic-card-header">
        <span
          className={
            isRTL ? "card-urdu traffic-card-title" : "traffic-card-title"
          }
        >
          {translations[language]?.trafficStats || "Traffic Stats"}
        </span>
      </div>
      <div className="filter-toggle">
        <div
          className="filter-highlight"
          style={{
            transform: `${
              isRTL
                ? `translateX(${logicalIdx * 100}%)`
                : `translateX(${filters?.indexOf(filter) * 100}%)`
            }`,
            width: `${100 / filters?.length}%`,
          }}
        />
        {filters.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {
              translations[language][
                f?.charAt(0)?.toUpperCase() + f?.slice(1) || "N/A"
              ]
            }
          </button>
        ))}
      </div>
      {statsData[activeTab].map((stat, idx) => (
        <div key={stat.label} className="traffic-card-stat">
          <div className="traffic-card-stat-row">
            <span
              className={
                isRTL
                  ? "card-urdu traffic-card-stat-label text-muted small "
                  : "traffic-card-stat-label text-muted small"
              }
            >
              {translations[language][stat?.label] || "N/A"}
            </span>
            {/* <MiniAreaChart color={stat.chartColor} /> */}
          </div>
          <div className="traffic-card-stat-value">{stat?.value || "N/A"}</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div className="traffic-card-footer">
              <span
                className="traffic-card-stat-change"
                style={{ color: stat?.positive ? "#27ae60" : "#e74c3c" }}
              >
                {stat?.change || "N/A"}
              </span>
              <span
                className={
                  isRTL
                    ? "card-urdu traffic-card-stat-desc"
                    : "traffic-card-stat-desc"
                }
              >
                {translations[language][stat?.description || "N/A"] || "N/A"}
              </span>
            </div>
            <MiniAreaChart color={stat?.chartColor} />
          </div>
          {idx < statsData[activeTab].length - 1 && (
            <hr className="traffic-card-divider" />
          )}
        </div>
      ))}
    </div>
  );
}

export default TrafficStatsCard;
