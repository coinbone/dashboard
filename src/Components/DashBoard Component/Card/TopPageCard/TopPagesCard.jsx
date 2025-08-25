import React from "react";
import "./TopPagesCard.css";
import { translations } from "../../../../utilities/Translation";
import { useLanguage } from "../../../../Context/LanguageProvider";
function TopPagesCard() {
  const { language } = useLanguage();
  const isRtl = document.documentElement.dir === "rtl";
  return (
    <div className="dash-card">
      <div className="dash-card-header">
        <h4 className={isRtl ? "card-urdu" : ""}>
          {translations[language]?.topPages || "Top Pages"}
        </h4>
        <i className="bx bx-dots-vertical-rounded"></i>
      </div>
      <div className="dash-card-body">
        <table className="table">
          <thead>
            <tr>
              <th className={isRtl ? "card-urdu" : ""}>
                {translations[language]?.source || "Source"}
              </th>
              <th className={isRtl ? "card-urdu" : ""}>
                {translations[language]?.pageViews || "Pageviews"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-secondary">tailadmin.com</td>
              <td className="text-end text-secondary">4.7K</td>
            </tr>
            <tr>
              <td className="text-secondary">preview.tailadmin.com</td>
              <td className="text-end text-secondary">3.4K</td>
            </tr>
            <tr>
              <td className="text-secondary">docs.tailadmin.com</td>
              <td className="text-end text-secondary">2.9K</td>
            </tr>
            <tr>
              <td className="text-secondary">tailadmin.com/components</td>
              <td className="text-end text-secondary">1.5K</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="dash-card-footer">
        <button className={isRtl ? "card-urdu report-btn" : "report-btn"}>
          {translations[language].pageReport} →
        </button>
      </div>
    </div>
  );
}

export default TopPagesCard;
