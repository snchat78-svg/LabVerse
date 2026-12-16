import { Profiler, StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

type LabVerseReactCommit = {
  id: string;
  phase: "mount" | "update" | "nested-update";
  actualDuration: number;
  baseDuration: number;
  startTime: number;
  commitTime: number;
};

declare global {
  interface Window {
    __labverseReactCommits?: LabVerseReactCommit[];
  }
}

// Development-only render attribution. Production renders the same App tree
// without the Profiler callback or any global instrumentation.
function recordAppRender(
  id: string,
  phase: LabVerseReactCommit["phase"],
  actualDuration: number,
  baseDuration: number,
  startTime: number,
  commitTime: number
) {
  const commits = window.__labverseReactCommits ?? [];
  commits.push({id, phase, actualDuration, baseDuration, startTime, commitTime});
  window.__labverseReactCommits = commits.slice(-250);
}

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
      {import.meta.env.DEV ? (
        <Profiler id="LabVerseApp" onRender={recordAppRender}>
          <App />
        </Profiler>
      ) : (
        <App />
      )}
    </>
  </StrictMode>
);
