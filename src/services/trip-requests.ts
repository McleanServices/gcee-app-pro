import "expo-sqlite/localStorage/install";

import type { NewTripRequest, TripRequest } from "@/types/trip";

const STORAGE_KEY = "trip-requests";

type Listener = () => void;
const listeners = new Set<Listener>();

function notify() {
  listeners.forEach((listener) => listener());
}

function readAll(): TripRequest[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  return JSON.parse(raw) as TripRequest[];
}

function writeAll(requests: TripRequest[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  notify();
}

function sortByNewest(requests: TripRequest[]) {
  return [...requests].sort(
    (a, b) =>
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
  );
}

// Cache the derived snapshot so useSyncExternalStore gets a stable reference.
// Recomputed only when the persisted payload actually changes.
let cachedRaw: string | null = null;
let cachedSnapshot: TripRequest[] = [];

export const tripRequestsStorage = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  getAll(): TripRequest[] {
    const raw = localStorage.getItem(STORAGE_KEY) ?? "";
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedSnapshot = sortByNewest(readAll());
    }
    return cachedSnapshot;
  },

  getById(id: string): TripRequest | undefined {
    return readAll().find((request) => request.id === id);
  },

  add(input: NewTripRequest): TripRequest {
    const request: TripRequest = {
      ...input,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      status: "pending",
      submittedAt: new Date().toISOString(),
    };

    writeAll([request, ...readAll()]);
    return request;
  },
};
