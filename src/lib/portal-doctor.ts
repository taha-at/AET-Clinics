"use client";

import { useSyncExternalStore } from "react";

export type DoctorId = "ahmed" | "ebrahim";

const STORAGE_KEY = "aet-portal-active-doctor";
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => listeners.delete(listener);
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) emitChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): DoctorId {
  if (typeof window === "undefined") return "ahmed";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "ebrahim"
      ? "ebrahim"
      : "ahmed";
  } catch {
    return "ahmed";
  }
}

function getServerSnapshot(): DoctorId {
  return "ahmed";
}

export function usePortalDoctor(): DoctorId {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setPortalDoctor(doctorId: DoctorId) {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, doctorId);
    } catch {
      // ignore
    }
  }
  emitChange();
}

