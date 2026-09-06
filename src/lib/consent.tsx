import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MEASUREMENT_ID, initAnalytics } from "./analytics";

const STORAGE_KEY = "mpp-cookie-consent";

export type ConsentStatus = "accepted" | "rejected" | "unset";

type ConsentState = {
  status: ConsentStatus;
  bannerOpen: boolean;
  accept: () => void;
  reject: () => void;
  /** Close the banner without recording a choice (nothing is tracked). */
  dismiss: () => void;
  openBanner: () => void;
};

const ConsentContext = createContext<ConsentState | null>(null);

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used inside ConsentProvider");
  return ctx;
}

function clearAnalyticsCookies() {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  const domains = [host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie.split(";").forEach((raw) => {
    const name = raw.split("=")[0]?.trim();
    if (!name) return;
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) return;
    domains.forEach((d) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
    });
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  });
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ConsentStatus>("unset");
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted") {
      setStatus("accepted");
      initAnalytics();
      return;
    }
    if (stored === "rejected") {
      setStatus("rejected");
      return;
    }
    const t = window.setTimeout(() => setBannerOpen(true), 900);
    return () => window.clearTimeout(t);
  }, []);

  const accept = useCallback(() => {
    window.localStorage.setItem(STORAGE_KEY, "accepted");
    setStatus("accepted");
    setBannerOpen(false);
    initAnalytics();
  }, []);

  const reject = useCallback(() => {
    window.localStorage.setItem(STORAGE_KEY, "rejected");
    setStatus("rejected");
    setBannerOpen(false);
    // Disable any gtag instance already loaded in this session.
    (window as unknown as Record<string, unknown>)[`ga-disable-${MEASUREMENT_ID}`] = true;
    clearAnalyticsCookies();
  }, []);

  const value = useMemo<ConsentState>(
    () => ({
      status,
      bannerOpen,
      accept,
      reject,
      dismiss: () => setBannerOpen(false),
      openBanner: () => setBannerOpen(true),
    }),
    [status, bannerOpen, accept, reject],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}
