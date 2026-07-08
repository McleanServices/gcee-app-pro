type Coordinate = [number, number];

type DirectionsRoute = {
  geometry?: {
    coordinates?: Coordinate[];
  };
};

type DirectionsResponse = {
  routes?: DirectionsRoute[];
};

const MAPBOX_DIRECTIONS_URL =
  "https://api.mapbox.com/directions/v5/mapbox/driving";

export async function fetchDrivingRoute(
  from: Coordinate,
  to: Coordinate,
  signal?: AbortSignal,
): Promise<Coordinate[] | null> {
  const accessToken = process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN;

  if (!accessToken) {
    return null;
  }

  const coordinates = `${from[0]},${from[1]};${to[0]},${to[1]}`;
  const params = new URLSearchParams({
    alternatives: "false",
    geometries: "geojson",
    overview: "full",
    steps: "false",
    access_token: accessToken,
  });

  try {
    const response = await fetch(
      `${MAPBOX_DIRECTIONS_URL}/${coordinates}?${params.toString()}`,
      {
        signal,
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as DirectionsResponse;
    return data.routes?.[0]?.geometry?.coordinates ?? null;
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }

    return null;
  }
}
