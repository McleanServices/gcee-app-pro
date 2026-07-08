import { MARIGOT_CENTER, PopularLocation } from "@/constants/popularLocations";

// Bounding box around the whole island: minLon,minLat,maxLon,maxLat
const ISLAND_BBOX = "-63.153,17.994,-62.955,18.134";

type PhotonProperties = {
  osm_type: string;
  osm_id: number;
  osm_key?: string;
  osm_value?: string;
  name?: string;
  street?: string;
  housenumber?: string;
  district?: string;
  city?: string;
  state?: string;
  country?: string;
  postcode?: string;
};

type PhotonFeature = {
  geometry: { coordinates: [number, number] };
  properties: PhotonProperties;
};

export type SearchResult = PopularLocation & {
  address?: string;
  category?: string;
};

function formatCategory(value: string): string {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatAddress(properties: PhotonProperties): string | undefined {
  const streetLine = [properties.housenumber, properties.street]
    .filter(Boolean)
    .join(" ");
  const locality = properties.district ?? properties.city;
  const parts = [streetLine, locality, properties.state].filter(Boolean);

  return parts.length > 0 ? parts.join(", ") : undefined;
}

function toSearchResult(feature: PhotonFeature): SearchResult | null {
  const { properties } = feature;
  const name = properties.name?.trim();

  if (!name) {
    return null;
  }

  const category = properties.osm_value
    ? formatCategory(properties.osm_value)
    : undefined;

  return {
    id: `osm-${properties.osm_type}-${properties.osm_id}`,
    name,
    coordinate: feature.geometry.coordinates,
    address: formatAddress(properties),
    category,
  };
}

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
    bbox: ISLAND_BBOX,
    limit: "8",
    lang: "en",
    lat: String(MARIGOT_CENTER[1]),
    lon: String(MARIGOT_CENTER[0]),
  });

  const response = await fetch(
    `https://photon.komoot.io/api/?${params.toString()}`,
    {
      signal,
      headers: {
        Accept: "application/json",
        "User-Agent": "gcee-app-pro/1.0",
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Search request failed: ${response.status}`);
  }

  const data = (await response.json()) as { features: PhotonFeature[] };

  return data.features
    .map(toSearchResult)
    .filter((result): result is SearchResult => result !== null);
}
