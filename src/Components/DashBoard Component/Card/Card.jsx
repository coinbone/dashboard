import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaUsers } from "react-icons/fa"; // You can swap this icon as needed
import { translations } from "../../../utilities/Translation";
import { useLanguage } from "../../../Context/LanguageProvider";
import "./Card.css";
const Card = ({
  title,
  value,
  percentage,
  icon: Icon,
  trend = "up",
  color = "success",
}) => {
  const { language } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";

  return (
    <div
      className="card shadow-sm border-0 p-3"
      style={{ borderRadius: "12px" }}
    >
      <div className=" mb-2 ">
        <div className="d-flex align-items-center">
          {Icon && (
            <div
              className={`bg-secondary bg-opacity-10  p-2 rounded-circle me-2 my-3`}
            >
              <Icon size={24} />
            </div>
          )}
        </div>
        <span
          className={
            isRTL ? " card-urdu my-4 text-secondary " : "  text-secondary card-title  "
          }
        >
          {translations[language][title] || "N/A"}
        </span>
      </div>
      <div className="d-flex justify-content-between  ">
        <h3 className="fw-bold">{value}</h3>
        <p
          className={`text-${color} bg-${color} text  bg-opacity-10 py-1 px-2 d-flex align-items-center `}
        >
          {trend === "up" ? "▲" : "▼"} {percentage}%
        </p>
      </div>
    </div>
  );
};

export default Card;
