import { FaStar, FaUsers, FaDollarSign } from "react-icons/fa";
import MarketingCard from "../../../Components/DashBoard Component/Card/MarketingCard/HeaderCard/MarketingCard";
import MarketingAreaChartCard from "../../../Components/DashBoard Component/Card/MarketingCard/BodyCards/MarketingAreaChart/MarketingAreaChartCard";
import TrafficStatsCard from "../../../Components/DashBoard Component/Card/MarketingCard/BodyCards/TrafficStatsCard/TrafficStatsCard";
import FeaturedCampaignsCard from "../../../Components/DashBoard Component/Card/MarketingCard/BodyCards/FeatureCampaignsCard/FeaturedCampaignsCard";
import TopTrafficSourceCard from "../../../Components/DashBoard Component/Card/MarketingCard/BodyCards/TopTrafficSourceCard/TopTrafficSourceCard";
import { translations } from "../../../utilities/Translation";
import { useLanguage } from "../../../Context/LanguageProvider";

function Marketing() {
  const { language } = useLanguage();
  return (
    <div className="containers">
      <div className="row g-3">
        <div className="col-lg-4 col-md-6 col-12">
          <MarketingCard
            icon={<FaStar />}
            title={translations[language].averageRate || "Avg. Client Rating"}
            value="7.8/10"
            change="+20%"
            comparison={translations[language]?.comparison || "Vs last month"}
            positive={true}
          />
        </div>
        <div className="col-lg-4 col-md-6 col-12">
          <MarketingCard
            icon={<FaUsers />}
            title={
              translations[language].instagramFollowers || "Instagram Followers"
            }
            value="5,934"
            change="-3.59%"
            comparison={translations[language]?.comparison || "Vs last month"}
            positive={false}
          />
        </div>
        <div className="col-lg-4 col-md-6 col-12">
          <MarketingCard
            icon={<FaDollarSign />}
            title={translations[language].totalRevenue || "Total Revenue"}
            value="$9,758"
            change="+15%"
            comparison={translations[language]?.comparison || "Vs last month"}
            positive={true}
          />
        </div>
      </div>

      {/* Chart Card Row */}
      <div className="row g-4 mt-3">
        <div className="col-lg-8 col-12">
          <MarketingAreaChartCard
            title={
              translations[language].impressionDataTraffic ||
              "Impression & Data Traffic"
            }
            value={"$9,758.00"}
            change={"+7.96%"}
            description={translations[language].totalRevenue || "Total Revenue"}
            positive={true}
          />
          <div className="mt-3">
            <FeaturedCampaignsCard />
          </div>
        </div>
        <div className="col-lg-4 col-12">
          <TrafficStatsCard />
          <div className="mt-3">
            <TopTrafficSourceCard />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Marketing;
