import React from "react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

const chartData = [
  { value: 10 },
  { value: 15 },
  { value: 12 },
  { value: 18 },
  { value: 14 },
  { value: 17 },
  { value: 13 },
  { value: 16 },
];

function MiniAreaChart({ color = "#27ae60" }) {
  return (
    <div style={{ width: 150, height: 40 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            fill={color}
            fillOpacity={0.15}
            strokeWidth={1}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
export default MiniAreaChart;
