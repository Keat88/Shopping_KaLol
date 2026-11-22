/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState, useCallback } from "react";
const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);
let idc = 0;
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const remove = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const add = useCallback((message, type = "success") => {
    const id = ++idc;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => remove(id), 3200);
  }, [remove]);
  const value = useMemo(() => ({ add, remove }), [add, remove]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-[100] space-y-2 w-[min(92vw,360px)]" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`card-surface px-4 py-3 text-sm font-medium border-l-4 ${t.type === "error" ? "border-l-danger" : "border-l-success"}`}>
            <div className="flex items-start justify-between gap-3">
              <span>{t.message}</span>
              <button onClick={() => remove(t.id)} className="text-subtle hover:text-foreground" aria-label="Dismiss notification">×</button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
