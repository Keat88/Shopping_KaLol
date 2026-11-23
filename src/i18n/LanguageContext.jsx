/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { DEFAULT_LANGUAGE, LANGUAGES, translate, translations } from "./index";

const LanguageContext = createContext(null);
export const useLanguage = () => useContext(LanguageContext);

const readLanguage = () => {
  try {
    const stored = localStorage.getItem("language");
    return translations[stored] ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readLanguage);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.classList.toggle("lang-km", language === "km");
    try { localStorage.setItem("language", language); } catch { void 0; }
  }, [language]);

  const setLanguage = useCallback((next) => {
    if (translations[next]) setLanguageState(next);
  }, []);
  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => (current === "en" ? "km" : "en"));
  }, []);
  const t = useCallback((key, values) => translate(language, key, values), [language]);

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t, languages: LANGUAGES }),
    [language, setLanguage, toggleLanguage, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
