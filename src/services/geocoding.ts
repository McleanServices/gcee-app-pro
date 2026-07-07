import { MARIGOT_CENTER, PopularLocation } from "@/constants/popularLocations";

const MAPBOX_TOKEN = process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN ?? "";

// Hard filter: SX = Sint Maarten (Dutch side), MF = Saint Martin (French side)
const ISLAND_COUNTRIES = "sx,mf";

// Bounding box around the whole island: minLon,minLat,maxLon,maxLat
const ISLAND_BBOX = "-63.153,17.994,-62.955,18.134";

type GeocodingFeature = {
  id: string;
  geometry: { coordinates: [number, number] };
  properties: {
    name: string;
    full_address?: string;
    place_formatted?: string;
  };
};

export type SearchResult = PopularLocation & {
  address?: string;
};

export async function searchIslandLocations(
  query: string,
  signal?: AbortSignal,
): Promise<SearchResult[]> {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  const params = new URLSearchParams({
    q: trimmed,
    country: ISLAND_COUNTRIES,
    bbox: ISLAND_BBOX,
    proximity: MARIGOT_CENTER.join(","),
    limit: "6",
    access_token: MAPBOX_TOKEN,
  });

  const response = await fetch(
    `https://api.mapbox.com/search/geocode/v6/forward?${params.toString()}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Geocoding request failed: ${response.status}`);
  }

  const data = (await response.json()) as { features: GeocodingFeature[] };

  return data.features.map((feature) => ({
    id: feature.id,
    name: feature.properties.name,
    coordinate: feature.geometry.coordinates,
    address:
      feature.properties.place_formatted ?? feature.properties.full_address,
  }));
}
