import React from "react";
import "./TopChannalsCard.css";
import { useLanguage } from "../../../../Context/LanguageProvider";
import { translations } from "../../../../utilities/Translation";
function TopChannelsCard() {
  const { language } = useLanguage();
  const isRtl = document.documentElement.dir === "rtl";
  return (
    <div className="dash-card">
      <div className="dash-card-header">
        <h4 className={isRtl ? "card-urdu" : ""}>
          {translations[language]?.topChannel || "Top Channel"}
        </h4>
        <i className="bx bx-dots-vertical-rounded"></i>
      </div>
      <div className="dash-card-body">
        <table className="table">
          <thead>
            <tr>
              <th className={isRtl ? "card-urdu" : ""}>
                {translations[language].source || "Top Pages"}
              </th>
              <th className={isRtl ? "card-urdu" : "text-end"}>
                {translations[language].visitors}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-secondary">Google</td>
              <td className="text-end text-secondary">4.7K</td>
            </tr>
            <tr>
              <td className="text-secondary">Facebook</td>
              <td className="text-end text-secondary">3.4K</td>
            </tr>
            <tr>
              <td className="text-secondary">Threads</td>
              <td className="text-end text-secondary">2.9K</td>
            </tr>
            <tr>
              <td className="text-secondary">Twitter</td>
              <td className="text-end text-secondary">1.5K</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="dash-card-footer">
        <button className={isRtl ? "card-urdu report-btn" : "report-btn"}>
          {translations[language].channelReport} →
        </button>
      </div>
    </div>
  );
}

export default TopChannelsCard;
