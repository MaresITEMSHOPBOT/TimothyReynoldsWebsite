"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { BRAND } from "@/lib/constants/brand";

const STORAGE_KEY = "mares-visited";

const subscribe = () => () => {};
const getSnapshot = () => {
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(STORAGE_KEY) === null;
};
const getServerSnapshot = () => false;

export function Loader() {
  const isFirstVisit = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (!isFirstVisit) return;
    window.sessionStorage.setItem(STORAGE_KEY, "1");
    const timer = window.setTimeout(() => setRemoved(true), 3200);
    return () => window.clearTimeout(timer);
  }, [isFirstVisit]);

  if (!isFirstVisit || removed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-bg"
      style={{ animation: "loader-out 1.2s ease 1.8s forwards" }}
    >
      <div
        className="text-script text-cream"
        style={{
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          opacity: 0,
          animation: "rise 1s ease forwards",
        }}
      >
        Otevři oči.
      </div>
      <div
        className="mt-3 text-[0.75rem] uppercase tracking-[0.35em] text-green-light"
        style={{ opacity: 0, animation: "rise 1s ease 0.3s forwards" }}
      >
        {BRAND.hashtag}
      </div>
    </div>
  );
}
