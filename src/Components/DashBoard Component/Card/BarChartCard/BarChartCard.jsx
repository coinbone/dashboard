import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./BarChartCard.css";
import { useLanguage } from "../../../../Context/LanguageProvider";
import { translations } from "../../../../utilities/Translation";

export default function BarChartCard({
  title, // e.g. "Monthly Sales"
  data = [],
  xKey = "name", // X-Axis key (e.g., "month")
  dataKey = "value", // Bar value key (e.g., "sales")
  barColor = "#4c6ef5",
  tooltipLabel, // e.g. "Sales", "Users", "Revenue"
  height = 220,
  filterButton,
  verticalDot = true,
  subHeading, // Optional subheading
}) {
  const { language } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";
  const filters = ["monthly", "quarterly", "annually"];

  const [filter, setFilter] = useState("annually");
  const minWidth = 100;
  const width = data.length * 100 < minWidth ? minWidth : data.length * 100;
  const CustomYAxisTick = ({ x, y, payload }) => {
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={isRTL ? "10" : "-50"}
          y={0}
          textAnchor={isRTL ? "end" : "start"}
          fill="#666"
        >
          {payload.value}
        </text>
      </g>
    );
  };
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            background: "#fff",
            border: "1px solid #ddd",
            padding: "8px 12px",
            borderRadius: "8px",
            boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{ display: "flex", alignItems: "center", marginTop: "4px" }}
          >
            {/* Colored Dot */}
            <span
              style={{
                display: "inline-block",
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: payload[0].fill,
                marginRight: 6,
              }}
            ></span>

            {/* Label + Value */}
            <span style={{ fontSize: "12px" }}>
              <span
                className={isRTL ? "card-urdu" : ""}
                style={
                  isRTL
                    ? { color: "#777", marginRight: 0 }
                    : { fontWeight: "500", color: "#777", marginRight: 0 }
                }
              >
                {tooltipLabel || translations[language].sales}:
              </span>
              <span style={{ color: "#333", fontWeight: "600" }}>
                {payload[0].value}
              </span>
            </span>
          </div>
        </div>
      );
    }
    return null;
  };
  const idx = filters.indexOf(filter);
  const logicalIdx = isRTL ? filters.length - 1 - idx : idx;
  return (
    <div className="chart-card">
      {/* Header */}
      <div className="chart-header">
        <div>
          <h4 className={isRTL ? "card-urdu mb-3" : "mb-1"}>{title}</h4>
          {subHeading && (
            <span
              className={
                isRTL ? "card-urdu text-secondary mb-2" : "subHeading text-secondary mb-1"
              }
            >
              {subHeading}
            </span>
          )}
        </div>
        {verticalDot && (
          <i className="bx bx-dots-vertical-rounded options-icon"></i>
        )}
        {filterButton && (
          <div className="filter-toggle mt-2">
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
        )}
      </div>

      {/* Chart */}
      <div className={`chart-content${isRTL ? "chart-rtl" : ""}`}>
        <ResponsiveContainer width="100%" height={height}>
          <BarChart
            data={data}
            width={width}
            barSize={10}
            margin={{
              top: 5,
              right: 10,
              // left: 10,
              bottom: 5,
            }}
            stackOffset={true}
          >
            <CartesianGrid vertical={false} strokeDasharray={"0 0"} />
            <XAxis
              dataKey={xKey}
              axisLine={false}
              tickLine={false}
              reversed={true}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={CustomYAxisTick}
              orientation={isRTL ? "right" : "left"}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey={dataKey} fill={barColor} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
