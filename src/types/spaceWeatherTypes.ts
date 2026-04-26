// ── Solar Flare ─────────────────────────────────────────────────────
// Mirrors one item returned by NASA's /DONKI/FLR endpoint
export interface SolarFlare {
  flrID: string;
  classType: string; // e.g. "X1.5", "M2.3", "C4.0"
  beginTime: string; // ISO-8601 date string
  peakTime: string;
  endTime: string | null; // null while flare is still active
  sourceLocation: string;
  activeRegionNum: number | null;
  linkedEvents: LinkedEvent[] | null;
}

// ── Geomagnetic Storm ───────────────────────────────────────────────
export interface GeoStorm {
  gstID: string;
  startTime: string;
  allKpIndex: KpIndex[];
  linkedEvents: LinkedEvent[] | null;
}

// ── Supporting types ────────────────────────────────────────────────
export interface KpIndex {
  observedTime: string;
  kpIndex: number;
  source: string;
}

export interface LinkedEvent {
  activityID: string;
}

// ── Generic API wrapper ─────────────────────────────────────────────
// Node-RED wraps every response in this shape.
// T is a placeholder — the caller fills it in.
export interface ApiResponse<T> {
  count: number;
  events: T[];
}

// ── Union type ──────────────────────────────────────────────────────
export type FlareClass = "X" | "M" | "C" | "B" | "A";

// Extracts the letter from a classType string: "X1.5" → "X"
export function getFlareClass(classType: string): FlareClass {
  const letter = classType[0]?.toUpperCase();
  if (letter === "X" || letter === "M" || letter === "C" || letter === "B")
    return letter;
  return "A";
}

// ── Interplanetary Shock ───────────────────────────────────────────────
// One item from NASA /DONKI/IPS
export interface InterplanetaryShock {
  catalog: string; // e.g. "M2M_CATALOG"
  activityID: string; // e.g. "2016-01-09T18:00:00-IPS-001"
  location: string; // e.g. "Earth", "STEREO A", "STEREO B"
  eventTime: string; // ISO-8601 — when the shock arrived
  submissionTime: string; // ISO-8601 — when it was logged
  versionId: number; // increments if the record is revised
  link: string; // URL to the DONKI detail page
  instruments: Instrument[]; // sensors that recorded the event
  linkedEvents: LinkedEvent[] | null; // related CMEs etc, or null if none
  sentNotifications: null; // always null in current data
}

// ── Instrument ───────────────────────────────────────────────────────
// Used by IPS (and other DONKI events) to describe the sensor that detected it
export interface Instrument {
  displayName: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// ADD THESE TO src/types/spaceWeather.ts
// ─────────────────────────────────────────────────────────────────────────────

// ── Asteroid diameter in one unit ────────────────────────────────────────────
export interface DiameterRange {
  estimated_diameter_min: number;
  estimated_diameter_max: number;
}

// ── All unit variants for estimated diameter ─────────────────────────────────
export interface EstimatedDiameter {
  kilometers: DiameterRange;
  meters: DiameterRange;
  miles: DiameterRange;
  feet: DiameterRange;
}

// ── Velocity & distance for a single close approach ──────────────────────────
export interface RelativeVelocity {
  kilometers_per_second: string; // NASA returns these as strings, not numbers
  kilometers_per_hour: string;
  miles_per_hour: string;
}

export interface MissDistance {
  astronomical: string;
  lunar: string;
  kilometers: string;
  miles: string;
}

// ── One close approach event ──────────────────────────────────────────────────
export interface CloseApproachData {
  close_approach_date: string; // "2015-09-08"
  close_approach_date_full: string; // "2015-Sep-08 20:28"
  epoch_date_close_approach: number; // Unix timestamp in ms
  relative_velocity: RelativeVelocity;
  miss_distance: MissDistance;
  orbiting_body: string; // "Earth", "Mars", etc.
}

// ── One Near-Earth Object ─────────────────────────────────────────────────────
export interface NearEarthObject {
  id: string;
  neo_reference_id: string;
  name: string;
  nasa_jpl_url: string;
  absolute_magnitude_h: number;
  estimated_diameter: EstimatedDiameter;
  is_potentially_hazardous_asteroid: boolean;
  close_approach_data: CloseApproachData[];
  is_sentry_object: boolean;
}

// ── Top-level NeoWs feed response ─────────────────────────────────────────────
// near_earth_objects is a dictionary: { "2015-09-07": [...], "2015-09-08": [...] }
// Record<string, NearEarthObject[]> types a plain object with string keys.
export interface NeoWsFeedResponse {
  element_count: number;
  near_earth_objects: Record<string, NearEarthObject[]>;
}
