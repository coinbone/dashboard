import React from "react";
import "./StatsCard.css";

const StatsCard = ({ title, value, change, comparison, positive = true }) => {
  const isRTL = document.documentElement.dir === "rtl";
  return (
    <div className="stats-card">
      <h6 className={isRTL ? "card-urdu" : "stats-title"}>{title || "title"}</h6>

      <div className="stats-content">
        <span className="stats-value">{value || "value"}</span>
        <div className="stats-footer">
          <span
            className={`stats-change ${positive ? "positive" : "negative"}`}
          >
            {change}
          </span>
          <span
            className={
              isRTL ? "card-urdu stats-comparison" : "stats-comparison"
            }
          >
            {comparison}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
