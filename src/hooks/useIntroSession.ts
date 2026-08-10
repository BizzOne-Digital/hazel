"use client";

import { useCallback, useSyncExternalStore } from "react";
import { introSessionKey } from "@/data/config";

function subscribeIntroSession(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("oam-intro-change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("oam-intro-change", onStoreChange);
  };
}

function getIntroSnapshot() {
  try {
    return sessionStorage.getItem(introSessionKey) === "1";
  } catch {
    return false;
  }
}

function getServerIntroSnapshot() {
  return false;
}

function notifyIntroChange() {
  window.dispatchEvent(new Event("oam-intro-change"));
}

export function useIntroSession() {
  const hasSeenIntro = useSyncExternalStore(
    subscribeIntroSession,
    getIntroSnapshot,
    getServerIntroSnapshot
  );

  const markIntroSeen = useCallback(() => {
    try {
      sessionStorage.setItem(introSessionKey, "1");
    } catch {
      /* ignore */
    }
    notifyIntroChange();
  }, []);

  const clearIntroSeen = useCallback(() => {
    try {
      sessionStorage.removeItem(introSessionKey);
    } catch {
      /* ignore */
    }
    notifyIntroChange();
  }, []);

  return { hasSeenIntro, ready: true, markIntroSeen, clearIntroSeen };
}
