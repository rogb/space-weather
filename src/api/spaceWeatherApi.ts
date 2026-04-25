import axios from "axios";
import type {
  SolarFlare,
  GeoStorm,
  InterplanetaryShock,
} from "../types/spaceWeatherTypes";

// Step 3 calls NASA directly.
// Step 7 swaps this for your Node-RED URL — nothing else changes.
const BASE = "https://api.nasa.gov/DONKI";

const KEY = "9P6fucXxp6nkJ6m5en5h0C3AM67HfQuoR2MwqLpg"; // free, ~30 req/hr — get your own at api.nasa.gov

// ── Date helpers ─────────────────────────────────────────────────────
// Return type is explicit: TypeScript enforces callers get a string back.
export function today(): string {
  return new Date().toISOString().split("T")[0] ?? "";
  // ?? '' is needed because split()[0] is string | undefined with noUncheckedIndexedAccess
}

export function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0] ?? "";
}

// ── API functions ────────────────────────────────────────────────────
// Each returns a typed Promise. The components know exactly what they'll get.
export async function fetchSolarFlares(
  start: string,
  end: string,
): Promise<SolarFlare[]> {
  const url = `${BASE}/FLR?startDate=${start}&endDate=${end}&api_key=${KEY}`;
  const { data } = await axios.get<SolarFlare[]>(url);
  return data;
}

export async function fetchGeoStorms(
  start: string,
  end: string,
): Promise<GeoStorm[]> {
  const url = `${BASE}/GST?startDate=${start}&endDate=${end}&api_key=${KEY}`;
  const { data } = await axios.get<GeoStorm[]>(url);
  return data;
}

export async function fetchInterplanetaryShocks(
  start: string,
  end: string,
): Promise<InterplanetaryShock[]> {
  const url = `${BASE}/IPS?startDate=${start}&endDate=${end}&api_key=${KEY}`;
  const { data } = await axios.get<InterplanetaryShock[]>(url);
  return data;
}
