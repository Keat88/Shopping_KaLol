/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState, useCallback } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);
let counter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const { t } = useLanguage();
  const remove = useCallback((id) => setToasts((current) => current.filter((item) => item.id !== id)), []);
  const add = useCallback((message, type = "success") => {
    const id = ++counter;
    setToasts((current) => [...current, { id, message, type }]);
    setTimeout(() => remove(id), 3200);
  }, [remove]);
  const value = useMemo(() => ({ add, remove }), [add, remove]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-[100] w-[min(92vw,360px)] space-y-2" aria-live="polite" role="status">
        {toasts.map((item) => (
          <div key={item.id} className={`card-surface pointer-events-auto border-l-4 px-4 py-3 text-sm font-medium ${item.type === "error" ? "border-l-danger" : "border-l-success"}`}>
            <div className="flex items-start justify-between gap-3">
              <span>{item.message}</span>
              <button type="button" onClick={() => remove(item.id)} className="text-subtle transition-colors hover:text-foreground" aria-label={t("common.dismiss")}>×</button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
