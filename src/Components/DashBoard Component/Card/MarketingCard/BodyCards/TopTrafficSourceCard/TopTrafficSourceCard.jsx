import React from "react";
import { FaGoogle, FaYoutube, FaFacebook } from "react-icons/fa";
import { SiInstagram } from "react-icons/si";
import "./TopTrafficSourceCard.css";
import { translations } from "../../../../../../utilities/Translation";
import { useLanguage } from "../../../../../../Context/LanguageProvider";

const sources = [
  {
    name: "Google",
    icon: <FaGoogle size={28} color="#4285F4" />,
    percent: 79,
  },
  {
    name: "Youtube",
    icon: <FaYoutube size={28} color="#FF0000" />,
    percent: 55,
  },
  {
    name: "Facebook",
    icon: <FaFacebook size={28} color="#1877F3" />,
    percent: 48,
  },
  {
    name: "Instagram",
    icon: <SiInstagram size={28} color="#E4405F" />,
    percent: 48,
  },
];

function TopTrafficSourceCard() {
  const { language } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";
  return (
    <div className="traffic-source-card">
      <div className="traffic-source-header">
        <span
          className={
            isRTL ? "card-urdu traffic-source-title" : "traffic-source-title"
          }
        >
          {translations[language].topTrafficSource}
        </span>
        <button className="traffic-source-menu-btn">
          <svg
            width="1.5em"
            height="1.5em"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 size-6"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M10.2441 6C10.2441 5.0335 11.0276 4.25 11.9941 4.25H12.0041C12.9706 4.25 13.7541 5.0335 13.7541 6C13.7541 6.9665 12.9706 7.75 12.0041 7.75H11.9941C11.0276 7.75 10.2441 6.9665 10.2441 6ZM10.2441 18C10.2441 17.0335 11.0276 16.25 11.9941 16.25H12.0041C12.9706 16.25 13.7541 17.0335 13.7541 18C13.7541 18.9665 12.9706 19.75 12.0041 19.75H11.9941C11.0276 19.75 10.2441 18.9665 10.2441 18ZM11.9941 10.25C11.0276 10.25 10.2441 11.0335 10.2441 12C10.2441 12.9665 11.0276 13.75 11.9941 13.75H12.0041C12.9706 13.75 13.7541 12.9665 13.7541 12C13.7541 11.0335 12.9706 10.25 12.0041 10.25H11.9941Z"
              fill="currentColor"
            ></path>
          </svg>
        </button>
      </div>
      <div className="traffic-source-list">
        {sources.map((src, idx) => (
          <div className="traffic-source-row" key={src.name}>
            <div className="traffic-source-info">
              {src.icon}
              <span className="traffic-source-name">{src.name}</span>
            </div>
            <div className="traffic-source-progress">
              <div className="traffic-source-bar-bg">
                <div
                  className="traffic-source-bar"
                  style={{
                    width: `${src.percent}%`,
                    background: "#3B82F6",
                  }}
                />
              </div>
              <span className="traffic-source-percent">{src.percent}%</span>
            </div>
          </div>
        ))}
      </div>
      <button
        className={
          isRTL ? " card-urdu traffic-source-viewall" : "traffic-source-viewall"
        }
      >
        {translations[language].viewAll}
      </button>
    </div>
  );
}

export default TopTrafficSourceCard;
