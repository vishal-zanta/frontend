import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

const langContext = createContext(null);

const LanguageContextProvider = ({ children }) => {
  const [lang, setLang] = useState(
    () => sessionStorage.getItem("user-lang") || "Hindi"
  );

  const toggle = useCallback(() => {
    setLang((prev) => {
      const updatedLang = prev === "English" ? "Hindi" : "English";
      sessionStorage.setItem("user-lang", updatedLang);
      return updatedLang;
    });
  }, []);

  const handleSetLang = useCallback((newLang) => {
    const normalized =
      newLang === "en" || newLang === "English" ? "English" : "Hindi";
    setLang(normalized);
    sessionStorage.setItem("user-lang", normalized);
  }, []);

  const isHindi = lang === "Hindi" || lang === "hi";
  const t = useCallback((en, hi) => (isHindi ? hi : en), [isHindi]);

  return (
    <langContext.Provider
      value={{ lang, isHindi, setLang: handleSetLang, toggle, t }}
    >
      {children}
    </langContext.Provider>
  );
};

export const useLanguage = () => useContext(langContext);

export default LanguageContextProvider;
