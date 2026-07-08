export type PopularLocation = {
  id: string;
  name: string;
  coordinate: [number, number];
};

export type TripLocation = {
  name: string;
  coordinate: [number, number] | null;
};

export const POPULAR_LOCATIONS: PopularLocation[] = [
  {
    id: "lobby",
    name: "Lobby",
    coordinate: [-63.0822, 18.0671],
  },
  {
    id: "maho-casino",
    name: "Maho casino",
    coordinate: [-63.1201, 18.0421],
  },
  {
    id: "marigot-market",
    name: "Marigot Market",
    coordinate: [-63.0855, 18.0698],
  },
  {
    id: "princess-juliana",
    name: "Princess Juliana Airport",
    coordinate: [-63.1089, 18.041],
  },
  {
    id: "orient-bay",
    name: "Orient Bay",
    coordinate: [-63.0234, 18.0892],
  },
  {
    id: "grand-case",
    name: "Grand Case",
    coordinate: [-63.0534, 18.1056],
  },
  {
    id: "philipsburg",
    name: "Philipsburg",
    coordinate: [-63.0458, 18.0237],
  },
  {
    id: "simpson-bay",
    name: "Simpson Bay",
    coordinate: [-63.0912, 18.0345],
  },
];

export const DEFAULT_PICKUP = "Lobby";
export const DEFAULT_DROPOFF = "Maho casino";

export const MARIGOT_CENTER: [number, number] = [-63.0822, 18.0671];

export function findLocationByName(name: string): PopularLocation | undefined {
  return POPULAR_LOCATIONS.find(
    (location) => location.name.toLowerCase() === name.toLowerCase(),
  );
}
