import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// Production-only registration: local development and HMR remain network-driven.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("./sw.js").catch(() => {
      // A denied or unsupported registration must not prevent normal online use.
    });
  }, { once: true });
}

function OfflineNotice() {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const updateConnection = () => setOnline(navigator.onLine);
    window.addEventListener("online", updateConnection);
    window.addEventListener("offline", updateConnection);
    return () => {
      window.removeEventListener("online", updateConnection);
      window.removeEventListener("offline", updateConnection);
    };
  }, []);
  if (online) return null;
  return (
    <div className="offline-notice" role="status" aria-live="polite">
      <span className="offline-notice__dot" aria-hidden="true" />
      <span><strong>Offline mode</strong> — cached LabVerse content is available. Saved work stays on this device.</span>
    </div>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("LabVerse root element #root was not found.");
createRoot(rootElement).render(
  <StrictMode>
    <>
      <OfflineNotice />
      <App />
    </>
  </StrictMode>
);
