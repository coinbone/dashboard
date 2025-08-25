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
import "./MarketingAreaChartCard.css";
import { translations } from "../../../../../../utilities/Translation";
import { useLanguage } from "../../../../../../Context/LanguageProvider";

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
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip shadow-sm">
        <p className="tooltip-label">{label}</p>
        {payload.map((entry, idx) => (
          <div key={idx} className="tooltip-item">
            <span
              className="tooltip-dot"
              style={{ backgroundColor: entry.stroke }}
            ></span>
            <span className="tooltip-text">
              {entry.name}: <strong>{entry.value}</strong>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function MarketingAreaChartCard({
  title,
  value = "$9,758.00",
  change = "+7.96%",
  positive = true,
  description = "Total Revenue",
}) {
  const isRTL = document.documentElement.dir === "rtl";
  const { language } = useLanguage();
  const [filter] = useState("monthly");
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
    <div className="marketing-card">
      <div className="card-header-row">
        <div>
          <h6 className={isRTL ? "card-urdu" : "card-title"}>
            {title || "Impression & Data Traffic"}
          </h6>
          <span className="text-muted small">Jun 1, 2024 – Dec 1, 2025</span>
        </div>

        <div className="revenue-title">
          <div className="d-flex align-items-center gap-2">
            <h4 className="mb-0">{value}</h4>
            <span
              className={`stats-change ${positive ? "positive" : "negative"}`}
            >
              {change}
            </span>
          </div>
          <span
            className={
              isRTL ? " card-urdu text-muted small" : "text-muted small"
            }
          >
            {description}
          </span>
        </div>
      </div>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={sampleData[filter]}
            margin={{ top: 20, right: 20, left: 10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f3f4f6"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              reversed={isRTL}
              tickFormatter={(month)=> translations[language]?.months[month]|| month}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              orientation={isRTL ? "right" : "left"}
              tick={CustomYAxisTick}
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
    </div>
  );
}
