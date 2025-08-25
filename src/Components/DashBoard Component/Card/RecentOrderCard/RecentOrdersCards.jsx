import React from "react";
import "./RecentOrdersCard.css";
import { translations } from "../../../../utilities/Translation";
import { useLanguage } from "../../../../Context/LanguageProvider";

const RecentOrdersCard = () => {
  const orders = [
    {
      product: "MacBook Pro 13”",
      variants: "2 Variants",
      price: "$2399.00",
      category: "Laptop",
      status: "Delivered",
      img: "https://react-demo.tailadmin.com/images/product/product-01.jpg",
    },
    {
      product: "Apple Watch Ultra",
      variants: "1 Variant",
      price: "$879.00",
      category: "Watch",
      status: "Pending",
      img: "https://react-demo.tailadmin.com/images/product/product-02.jpg",
    },
    {
      product: "iPhone 15 Pro Max",
      variants: "2 Variants",
      price: "$1869.00",
      category: "SmartPhone",
      status: "Delivered",
      img: "https://react-demo.tailadmin.com/images/product/product-03.jpg",
    },
    {
      product: "iPad Pro 3rd Gen",
      variants: "2 Variants",
      price: "$1699.00",
      category: "Electronics",
      status: "Canceled",
      img: "https://react-demo.tailadmin.com/images/product/product-04.jpg",
    },
    {
      product: "AirPods Pro 2nd Gen",
      variants: "1 Variant",
      price: "$240.00",
      category: "Accessories",
      status: "Delivered",
      img: "https://react-demo.tailadmin.com/images/product/product-05.jpg",
    },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "status delivered";
      case "Pending":
        return "status pending";
      case "Canceled":
        return "status canceled";
      default:
        return "status";
    }
  };

  const { language } = useLanguage();
  const isRTL = document.documentElement.dir === "rtl";

  return (
    <div className="card-container">
      <div className="card-header">
        <h5 className={isRTL ? "card-urdu" : ""}>
          {translations[language].recentOrders}
        </h5>
        <div className="card-actions">
          <button className={isRTL ? "card-urdu btn" : "btn filter-btn"}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {" "}
              <path
                d="M2.29004 5.90393H17.7067"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />{" "}
              <path
                d="M17.7075 14.0961H2.29085"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />{" "}
              <path
                d="M12.0826 3.33331C13.5024 3.33331 14.6534 4.48431 14.6534 5.90414C14.6534 7.32398 13.5024 8.47498 12.0826 8.47498C10.6627 8.47498 9.51172 7.32398 9.51172 5.90415C9.51172 4.48432 10.6627 3.33331 12.0826 3.33331Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M7.91745 11.525C6.49762 11.525 5.34662 12.676 5.34662 14.0959C5.34661 15.5157 6.49762 16.6667 7.91745 16.6667C9.33728 16.6667 10.4883 15.5157 10.4883 14.0959C10.4883 12.676 9.33728 11.525 7.91745 11.525Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            {translations[language]?.filter || "Filter"}
          </button>
          <button className={isRTL ? "card-urdu btn" : "btn"}>
            {translations[language]?.seeAll || "See All"}
          </button>
        </div>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th className={isRTL ? "card-urdu" : ""}>
                {translations[language]?.products || "Products"}
              </th>
              <th className={isRTL ? "card-urdu" : ""}>
                {translations[language]?.category || "Category"}
              </th>
              <th className={isRTL ? "card-urdu" : ""}>
                {translations[language]?.price || "Price"}
              </th>
              <th className={isRTL ? "card-urdu" : ""}>
                {translations[language]?.status || "Status"}
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={i}>
                <td data-label="Product">
                  <div className="product-cell">
                    <img src={o.img} alt={o.product} className="product-img" />
                    <div>
                      <strong>{o.product}</strong>
                      <p className="variants">{o.variants}</p>
                    </div>
                  </div>
                </td>
                <td data-label="Category">{o.category}</td>
                <td data-label="Price">{o.price}</td>
                <td data-label="Status">
                  <span className={getStatusClass(o.status)}>{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrdersCard;
