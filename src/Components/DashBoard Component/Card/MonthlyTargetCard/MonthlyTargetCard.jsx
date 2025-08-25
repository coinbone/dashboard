import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./MonthlyTargetCard.css";
import { translations } from "../../../../utilities/Translation";
import { useLanguage } from "../../../../Context/LanguageProvider";

export default function MonthlyTargetCard({
  percentage = 75.55,
  growth = "+10%",
  target = "$20K",
  revenue = "$20K",
  today = "$20K",
  message = "You earn $3287 today, it's higher than last month. Keep up your good work!",
}) {
  const { language } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";

  return (
    <div className="card-container ">
      <div className="card-headers">
        <h4 className={isRTL ? "card-urdu" : ""}>
          {translations[language].MonthlyTarget}
        </h4>
        <span className={isRTL ? "card-urdu mt-2" : "subText "}>
          {translations[language].TargetDescription}
        </span>
      </div>

      {/* Progress */}
      <div className="progress-wrapper">
        <CircularProgressbar
          value={percentage}
          text={`${percentage.toFixed(2)}%`}
          strokeWidth={4}
          circleRatio={0.5} // semi circle
          styles={buildStyles({
            rotation: 0.75, // rotate semicircle
            strokeLinecap: "round",
            trailColor: "#f0f0f0",
            pathColor: "#4c6ef5",
            textColor: "#111",
            textSize: "16px",
          })}
        />
        <span className="growth-badge">{growth}</span>
      </div>

      {/* Message */}
      <span className={isRTL ? "card-urdu message" : "message"}>
        {translations[language].messageinCard}
      </span>

      {/* Footer Stats */}
      <div className="card-footer">
        <div className="stat">
          <span
            className={isRTL ? "card-urdu text-secondary md-1" : "text-secondary"}
          >
            {translations[language].target}
          </span>
          <div className="target-stat">
            <strong>{target}</strong>
            <span className="down ms-2 fs-5">↓</span>
          </div>
        </div>
        <div className="stat">
          <span
            className={isRTL ? "card-urdu text-secondary mb-1" : "text-secondary"}
          >
            {translations[language].Revenue}
          </span>
          <div className="target-stat">
            <strong>{revenue}</strong>
            <span className="up ms-2 fs-5">↑</span>
          </div>
        </div>
        <div className="stat">
          <span
            className={isRTL ? "card-urdu text-secondary mb-1" : "text-secondary"}
          >
            {translations[language].today}
          </span>
          <div className="target-stat">
            <strong>{today}</strong>
            <span className="up ms-2 fs-5">↑</span>
          </div>
        </div>
      </div>
    </div>
  );
}
