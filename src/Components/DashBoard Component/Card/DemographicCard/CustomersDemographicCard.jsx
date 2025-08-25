import React from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import "./CustomersDemographicCard.css";
import { translations } from "../../../../utilities/Translation";
import { useLanguage } from "../../../../Context/LanguageProvider";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const CustomersDemographicCard = () => {
  const customers = [
    {
      country: "USA",
      count: 2379,
      percent: 79,
      coords: [-100, 40],
      flag: require("../../../../assets/images/united-states.png"),
    },
    {
      country: "France",
      count: 589,
      percent: 23,
      coords: [2.2, 46],
      flag: require("../../../../assets/images/flag.png"),
    },
  ];

  const { language } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";
  return (
    <div className="customer-card">
      {/* Header */}
      <div className="card-headers">
        <h5 className={isRTL ? "card-urdu" : ""}>
          {translations[language].customersDemographic ||
            "Customers Demographic"}
        </h5>
        <span className={isRTL ? "card-urdu text-secondary mt-1" : "subtitle"}>
          {translations[language].demographicDescription ||
            "Number of customers from countries"}
        </span>
      </div>

      {/* 🌍 World Map */}
      <div className="map-container">
        <ComposableMap
          projectionConfig={{ scale: 140 }}
          width={400}
          height={200}
          style={{ width: "100%", height: "100%" }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#E5E7EB"
                  stroke="#fff"
                  strokeWidth={0.5}
                />
              ))
            }
          </Geographies>
          {customers.map(({ coords }, i) => (
            <Marker key={i} coordinates={coords}>
              <circle r={6} fill="#2563eb" stroke="#fff" strokeWidth={2} />
            </Marker>
          ))}
        </ComposableMap>
      </div>
      <div className="customers-list">
        {customers.map((c, i) => (
          <div className="customer-item" key={i}>
            {/* Flag */}
            <div className="customer-flag">
              <img src={c.flag} alt={c.country} />
            </div>

            {/* Info */}
            <div className="customer-info">
              <strong>{c.country}</strong>
              <span className="customer-subtext">
                {c.count.toLocaleString()} {translations[language].Customers}
              </span>
            </div>

            {/* Progress */}
            <div className="customer-progress">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${c.percent}%` }}
                ></div>
              </div>
              <span className="percent">{c.percent}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomersDemographicCard;
