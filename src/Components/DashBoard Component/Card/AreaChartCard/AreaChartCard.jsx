import React, { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import "./AreaChartCard.css";
import { translations } from "../../../../utilities/Translation";
import { useLanguage } from "../../../../Context/LanguageProvider";

const sampleData = {
  monthly: [
    { name: "Jan", target: 180, revenue: 40 },
    { name: "Feb", target: 190, revenue: 30 },
    { name: "Mar", target: 170, revenue: 50 },
    { name: "Apr", target: 160, revenue: 40 },
    { name: "May", target: 175, revenue: 55 },
    { name: "Jun", target: 168, revenue: 40 },
    { name: "Jul", target: 172, revenue: 70 },
    { name: "Aug", target: 200, revenue: 100 },
    { name: "Sep", target: 220, revenue: 110 },
    { name: "Oct", target: 210, revenue: 120 },
    { name: "Nov", target: 230, revenue: 150 },
  ],
  quarterly: [
    { name: "Q1", target: 540, revenue: 120 },
    { name: "Q2", target: 500, revenue: 135 },
    { name: "Q3", target: 600, revenue: 280 },
    { name: "Q4", target: 660, revenue: 390 },
  ],
  annually: [
    { name: "2021", target: 2200, revenue: 750 },
    { name: "2022", target: 2400, revenue: 980 },
    { name: "2023", target: 2600, revenue: 1200 },
    { name: "2024", target: 2800, revenue: 1450 },
  ],
};

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-label">{label}</p>
        {payload.map((entry, idx) => (
          <div key={idx} className="tooltip-item">
            <span
              className="tooltip-dot"
              style={{ backgroundColor: entry.stroke }}
            ></span>
            <span>
              <strong>{entry.name}: </strong>
              <span style={{ color: entry.stroke }}>{entry.value}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AreaChartCard() {
  const isRTL = document.documentElement.dir === "rtl";

  const { language } = useLanguage();
  const [filter, setFilter] = useState("annually");

  const filters = ["monthly", "quarterly", "annually"];
  const idx = filters.indexOf(filter);
  const logicalIdx = isRTL ? filters.length - 1 - idx : idx;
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
  return (
    <div className="card shadow-sm rounded-4 p-3 bg-white h-100">
      <div className="card-header-row">
        <div>
          <h5 className={isRTL ? "card-urdu mb-3" : "mb-1"}>
            {translations[language].statistics}
          </h5>
          <span
            className={
              isRTL
                ? "card-urdu text-muted small mt-2 "
                : "text-muted small mb-0"
            }
          >
            {translations[language].areaCardSubHeading}
          </span>
        </div>

        {/* Animated Toggle */}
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
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={sampleData[filter]}
          padding={{
            left: isRTL ? 50 : 0,
            right: isRTL ? 10 : 20,
            top: 10,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#2563eb" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#60a5fa" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            reversed={isRTL}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            orientation={isRTL ? "right" : "left"}
            tick={CustomYAxisTick}
            // mirror={isRTL}
            // padding={{ top: 0, bottom: 0 }}
          />
          <Tooltip content={<CustomTooltip />} />

          <Area
            type="monotone"
            dataKey="target"
            stroke="#2563eb"
            fill="url(#colorTarget)"
            strokeWidth={2}
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#60a5fa"
            fill="url(#colorRevenue)"
            strokeWidth={2}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
