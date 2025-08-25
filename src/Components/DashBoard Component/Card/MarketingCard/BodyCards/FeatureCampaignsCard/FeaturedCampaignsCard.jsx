import React from "react";
import { FaFacebook, FaGoogle, FaYoutube } from "react-icons/fa";
import { SiSlack, SiGoogleads, SiInstagram } from "react-icons/si";
import "./FeaturedCampaignsCard.css";
import { translations } from "../../../../../../utilities/Translation";
import { useLanguage } from "../../../../../../Context/LanguageProvider";

const campaigns = [
  {
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Wilson Gouse",
    icon: <SiSlack size={28} color="#4A154B" />,
    title: "Grow your brand by...",
    subtitle: "Ads campaign",
    status: "Success",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/33.jpg",
    name: "Wilson Gouse",
    icon: <FaFacebook size={28} color="#1877F3" />,
    title: "Make Better Ideas...",
    subtitle: "Ads campaign",
    status: "Pending",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Wilson Gouse",
    icon: <SiGoogleads size={28} color="#4285F4" />,
    title: "Increase your website tra...",
    subtitle: "Ads campaign",
    status: "Success",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    name: "Wilson Gouse",
    icon: <SiInstagram size={28} color="#E4405F" />,
    title: "Grow your brand by...",
    subtitle: "Ads campaign",
    status: "Failed",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/34.jpg",
    name: "Wilson Gouse",
    icon: <FaGoogle size={28} color="#4285F4" />,
    title: "Grow your brand by...",
    subtitle: "Ads campaign",
    status: "Success",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/35.jpg",
    name: "Wilson Gouse",
    icon: <FaYoutube size={28} color="#FF0000" />,
    title: "Grow your brand by...",
    subtitle: "Ads campaign",
    status: "Success",
  },
];

const statusColors = {
  Success: "#D1FADF",
  Pending: "#FFF6E0",
  Failed: "#FEE4E2",
};

const statusTextColors = {
  Success: "#12B76A",
  Pending: "#F79009",
  Failed: "#F04438",
};

function FeaturedCampaignsCard() {
  const { language } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";
  return (
    <div className="featured-card">
      <div className="featured-card-header">
        <span
          className={
            isRTL ? "card-urdu featured-card-title" : "featured-card-title"
          }
        >
          {translations[language].featuredCampaigns || "Featured Campaigns"}
        </span>
        {/* <button className="btn btn-link p-0" style={{ color: "#bbb" }}>
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="4" cy="10" r="2" />
            <circle cx="10" cy="10" r="2" />
            <circle cx="16" cy="10" r="2" />
          </svg>
        </button> */}
      </div>
      <div className="featured-table">
        <div className="featured-table-header">
          <span className={isRTL?"card-urdu":""}>{translations[language].products}</span>
          <span className={isRTL?"card-urdu":""}>{translations[language].campaign}</span>
          <span className={isRTL?"card-urdu":""}>{translations[language].status}</span>
        </div>
        {campaigns.map((c, idx) => (
          <div className="featured-table-row" key={idx}>
            <div className="featured-table-product">
              <img src={c.avatar} alt={c.name} className="featured-avatar" />
              <span className="featured-name">{c.name}</span>
            </div>
            <div className="featured-table-campaign">
              {c.icon}
              <div className="featured-campaign-info">
                <span className="featured-campaign-title">{c.title}</span>
                <span className="featured-campaign-sub">{c.subtitle}</span>
              </div>
            </div>
            <div className="featured-table-status">
              <span
                className="featured-status"
                style={{
                  background: statusColors[c.status],
                  color: statusTextColors[c.status],
                }}
              >
                {c.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturedCampaignsCard;
