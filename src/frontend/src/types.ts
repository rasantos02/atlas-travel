// Re-export backend types with frontend-friendly aliases
export type {
  CountryPublic as Country,
  USStatePublic as USState,
  Trip,
  Stats,
  ContinentStat,
  AddTripPayload,
  UpdateTripPayload,
  CountryStatus,
  StateStatus,
} from "./backend";

export type MilestoneStatus = string;

export type TravelStatus = "visited" | "lived" | "wishlist" | null;

export const TRAVEL_STATUSES: TravelStatus[] = ["visited", "lived", "wishlist"];

export const STATUS_LABELS: Record<string, string> = {
  visited: "Visited",
  lived: "Lived",
  wishlist: "Wishlist",
};

export const CONTINENTS = [
  "Africa",
  "Asia",
  "Europe",
  "North America",
  "Oceania",
  "South America",
] as const;

export type Continent = (typeof CONTINENTS)[number];
