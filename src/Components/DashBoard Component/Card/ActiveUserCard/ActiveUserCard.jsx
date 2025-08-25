import React from "react";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";
import "./ActiveUserCard.css";
import { translations } from "../../../../utilities/Translation";
import { useLanguage } from "../../../../Context/LanguageProvider";

const data = [
  { name: "Mon", value: 100 },
  { name: "Tue", value: 150 },
  { name: "Wed", value: 120 },
  { name: "Thu", value: 180 },
  { name: "Fri", value: 140 },
  { name: "Sat", value: 200 },
  { name: "Sun", value: 160 },
];

export default function ActiveUsersCard() {
  const { language } = useLanguage();
  return (
    <div className="active-card">
      {/* Header */}
      <div className="active-card-header">
        <h5>{translations[language].activeUser}</h5>
        <i className="bx bx-dots-vertical-rounded"></i>
      </div>

      {/* Live Visitors */}
      <div className="live-visitors">
        <span className="dot"></span>
        <h2>364</h2>
        <p>Live visitors</p>
      </div>

      {/* Line Chart */}
      <div className="active-chart">
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={data}>
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#4c6ef5"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Stats */}
      <div className="active-stats">
        <div>
          <h6>224</h6>
          <span>Avg, Daily</span>
        </div>
        <div>
          <h6>1.4K</h6>
          <span>Avg, Weekly</span>
        </div>
        <div>
          <h6>22.1K</h6>
          <span>Avg, Monthly</span>
        </div>
      </div>
    </div>
  );
}
