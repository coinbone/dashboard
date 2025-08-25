import React from "react";
import "./MarketingCard.css";

const MarketingCard = ({
  icon,
  title,
  value,
  change,
  comparison,
  positive = true,
}) => {
  const isRTL = document.documentElement.dir === "rtl";
  return (
    <div className="stats-card">
      <div className="icon-box">{icon}</div>
      <h6 className={isRTL ? "card-urdu" : "stats-title"}>{title}</h6>
      <div className="stats-content">
        <span className="stats-value">{value}</span>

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

export default MarketingCard;
