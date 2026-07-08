import { useMemo, useSyncExternalStore } from "react";

import { tripRequestsStorage } from "@/services/trip-requests";
import type { TripRequest } from "@/types/trip";

export function useTripRequests(): TripRequest[] {
  return useSyncExternalStore(
    tripRequestsStorage.subscribe,
    tripRequestsStorage.getAll,
    tripRequestsStorage.getAll,
  );
}

export function useTripRequest(id: string): TripRequest | undefined {
  const requests = useTripRequests();

  return useMemo(
    () => requests.find((request) => request.id === id),
    [id, requests],
  );
}
