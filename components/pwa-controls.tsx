"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

type NavigatorWithInstall = Navigator & {
  install?: () => Promise<void>;
  standalone?: boolean;
};

declare global {
  interface Window {
    qrfreeInstallPrompt?: InstallPromptEvent;
  }
}

export default function PwaControls() {
  const pathname = usePathname() || "/";
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [isIosSafari, setIsIosSafari] = useState(false);
  const [supportsWebInstall, setSupportsWebInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showIosInstructions, setShowIosInstructions] = useState(false);

  useEffect(() => {
    const checkInstalled = () => {
      const standalone = window.matchMedia("(display-mode: standalone)").matches
        || (navigator as NavigatorWithInstall).standalone === true;
      setIsInstalled(standalone);
    };
    checkInstalled();
    setSupportsWebInstall(
      typeof (Navigator.prototype as NavigatorWithInstall).install === "function",
    );

    const userAgent = navigator.userAgent;
    const isIosDevice = /iPad|iPhone|iPod/i.test(userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isSafari = /Safari/i.test(userAgent)
      && !/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(userAgent);
    setIsIosSafari(isIosDevice && isSafari);

    const syncInstallPrompt = () => {
      setInstallPrompt(window.qrfreeInstallPrompt ?? null);
    };
    const handleAppInstalled = () => {
      window.qrfreeInstallPrompt = undefined;
      setInstallPrompt(null);
      setIsInstalled(true);
      setShowIosInstructions(false);
    };

    syncInstallPrompt();
    window.addEventListener("qrfreeinstallready", syncInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("qrfreeinstallready", syncInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    let cancelled = false;
    const generatorPath = isEnglish ? "/en/generate" : "/generate";

    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then(async (registration) => {
        await navigator.serviceWorker.ready;
        if (cancelled) return;

        const worker = navigator.serviceWorker.controller ?? registration.active;
        worker?.postMessage({ type: "CACHE_GENERATOR", path: generatorPath });
      })
      .catch((error: unknown) => {
        console.warn("QRFree offline support could not be enabled.", error);
      });

    return () => {
      cancelled = true;
    };
  }, [isEnglish]);

  const install = async () => {
    const installNavigator = navigator as NavigatorWithInstall;
    if (supportsWebInstall && installNavigator.install) {
      try {
        await installNavigator.install();
        setIsInstalled(true);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.error("QRFree could not be installed.", error);
        }
      }
      return;
    }

    if (installPrompt) {
      const promptEvent = installPrompt;
      window.qrfreeInstallPrompt = undefined;
      setInstallPrompt(null);
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice.outcome === "accepted") setIsInstalled(true);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.error("QRFree could not be installed.", error);
        }
      }
      return;
    }

    if (isIosSafari) setShowIosInstructions(true);
  };

  if (isInstalled || (!supportsWebInstall && !installPrompt && !isIosSafari)) return null;

  return (
    <>
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-cyan-700/20 bg-cyan-50 px-3 py-1.5 text-xs font-semibold text-cyan-950 transition hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
        aria-haspopup={isIosSafari && !supportsWebInstall && !installPrompt ? "dialog" : undefined}
      >
        <Download aria-hidden="true" size={14} />
        {isEnglish ? "Install QRFree" : "Cài QRFree"}
      </button>

      {showIosInstructions && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-ios-title"
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
          >
            <h2 id="pwa-ios-title" className="text-lg font-bold">
              {isEnglish ? "Add QRFree to your Home Screen" : "Thêm QRFree vào Màn hình chính"}
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-600">
              {isEnglish ? (
                <>
                  <li>Tap the Share button in Safari.</li>
                  <li>Choose “Add to Home Screen”.</li>
                  <li>Tap “Add” to finish.</li>
                </>
              ) : (
                <>
                  <li>Chạm nút Chia sẻ trong Safari.</li>
                  <li>Chọn “Thêm vào Màn hình chính”.</li>
                  <li>Chạm “Thêm” để hoàn tất.</li>
                </>
              )}
            </ol>
            <button
              type="button"
              onClick={() => setShowIosInstructions(false)}
              className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
            >
              {isEnglish ? "Got it" : "Đã hiểu"}
            </button>
          </section>
        </div>
      )}
    </>
  );
}
