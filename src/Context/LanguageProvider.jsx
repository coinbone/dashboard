import React, { useState, createContext, useContext } from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en"); // Default language
  const rtlLanguages = ["ur"];
  const setPageDirection = (language) => {
    const dir = rtlLanguages.includes(language) ? "rtl" : "ltr";
    document.documentElement.dir = dir;
  };
  const changeLanguage = (e) => {
    setLanguage(e);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage ,setPageDirection}}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
