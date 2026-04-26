import { useState } from "react";
import {
  Box,
  Typography,
  LinearProgress,
  Alert,
  Card,
  CardContent,
  Chip,
  Stack,
  IconButton,
  Tooltip,
  Divider,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import useFetch from "../hooks/useFetch";
import type { NearEarthObject } from "../types/spaceWeatherTypes";
import { fetchAsteroids, daysAgo, today } from "../api/spaceWeatherApi";

// ── Filter type ───────────────────────────────────────────────────────────────
// A union type constrains the toggle to exactly these three values.
// TypeScript will error if you pass anything else.
type Filter = "all" | "hazardous" | "safe";

// ── Diameter helper ───────────────────────────────────────────────────────────
// Returns a human-readable size estimate in metres, rounded to the nearest metre.
function diameterLabel(neo: NearEarthObject): string {
  const min = Math.round(neo.estimated_diameter.meters.estimated_diameter_min);
  const max = Math.round(neo.estimated_diameter.meters.estimated_diameter_max);
  return `${min}–${max} m`;
}

// ── Miss distance helper ──────────────────────────────────────────────────────
// Picks the first (closest) close approach and formats the lunar distance.
function closestApproach(neo: NearEarthObject): string {
  const approach = neo.close_approach_data[0];
  if (!approach) return "Unknown";
  const lunar = parseFloat(approach.miss_distance.lunar).toFixed(1);
  const date = approach.close_approach_date_full;
  return `${lunar} LD on ${date}`;
}

// ── Miss distance in km helper ────────────────────────────────────────────────
function closestApproachKm(neo: NearEarthObject): string {
  const approach = neo.close_approach_data[0];
  if (!approach) return "Unknown";
  const km = parseFloat(approach.miss_distance.kilometers);
  const formatted =
    km >= 1000000 ? `${(km / 1000000).toFixed(1)}M km` : km.toLocaleString();
  return formatted;
}

// ── Speed helper ──────────────────────────────────────────────────────────────
function speedLabel(neo: NearEarthObject): string {
  const approach = neo.close_approach_data[0];
  if (!approach) return "—";
  const kph = parseFloat(approach.relative_velocity.kilometers_per_hour);
  return `${Math.round(kph).toLocaleString()} km/h`;
}

export default function Asteroids() {
  // useFetch<T> — same custom hook pattern as Geomagnetic and IPS pages.
  // Fetch the last 7 days — NeoWs limits the window to 7 days per request.
  const {
    data: asteroids,
    loading,
    error,
    refetch,
  } = useFetch<NearEarthObject[]>(() => fetchAsteroids(daysAgo(7), today()));

  // Local UI state — filter is typed as the Filter union, not plain string.
  const [filter, setFilter] = useState<Filter>("all");

  // Derived list: filter on the client, no extra fetch needed.
  const visible: NearEarthObject[] = (asteroids ?? []).filter((neo) => {
    if (filter === "hazardous") return neo.is_potentially_hazardous_asteroid;
    if (filter === "safe") return !neo.is_potentially_hazardous_asteroid;
    return true;
  });

  if (loading)
    return (
      <Box sx={{ mt: 8, mx: 4 }}>
        <LinearProgress />
      </Box>
    );

  if (error)
    return (
      <Alert severity="error" sx={{ m: 4 }}>
        {error}
      </Alert>
    );

  // Count hazardous objects for the summary chips
  const hazardousCount = (asteroids ?? []).filter(
    (n) => n.is_potentially_hazardous_asteroid,
  ).length;

  return (
    <Box sx={{ p: 4 }}>
      {/* ── Page header ───────────────────────────────────────────── */}
      <Stack direction="row" spacing={2} sx={{ alignItems: "center", mb: 1 }}>
        <RocketLaunchIcon sx={{ color: "primary.main", fontSize: 32 }} />
        <Typography variant="h4">Near-Earth Asteroids</Typography>
        <Chip label={`${asteroids?.length ?? 0} total`} color="primary" />
        {hazardousCount > 0 && (
          <Chip
            icon={<WarningAmberIcon />}
            label={`${hazardousCount} hazardous`}
            color="error"
          />
        )}
        <Tooltip title="Refresh">
          <IconButton onClick={refetch}>
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Stack>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Showing the past 7 days (NeoWs maximum window per request). Potentially
        Hazardous Asteroids (PHAs) pass within 0.05 AU and are larger than ~140
        m.
      </Typography>

      {/* ── Filter toggle ─────────────────────────────────────────── */}
      <ToggleButtonGroup
        value={filter}
        exclusive
        onChange={(_e, val: Filter | null) => {
          // ToggleButtonGroup can return null if the active button is clicked again.
          // Fall back to 'all' rather than clearing the filter entirely.
          if (val !== null) setFilter(val);
        }}
        size="small"
        sx={{ mb: 3 }}
      >
        <ToggleButton value="all">All ({asteroids?.length ?? 0})</ToggleButton>
        <ToggleButton value="hazardous" sx={{ color: "error.main" }}>
          Hazardous ({hazardousCount})
        </ToggleButton>
        <ToggleButton value="safe">
          Safe ({(asteroids?.length ?? 0) - hazardousCount})
        </ToggleButton>
      </ToggleButtonGroup>

      {/* ── Empty state ───────────────────────────────────────────── */}
      {visible.length === 0 && (
        <Alert severity="info">No asteroids match the current filter.</Alert>
      )}

      {/* ── Asteroid cards ────────────────────────────────────────── */}
      <Stack spacing={2}>
        {visible.map((neo: NearEarthObject) => (
          <Card
            key={neo.id}
            sx={{
              // Subtle red tint on hazardous objects so they stand out
              borderLeft: neo.is_potentially_hazardous_asteroid
                ? "3px solid"
                : "none",
              borderColor: "error.main",
            }}
          >
            <CardContent>
              {/* Title row */}
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ alignItems: "center" }}
                >
                  <Typography variant="h6" sx={{ fontSize: "0.95rem" }}>
                    {neo.name}
                  </Typography>
                  {neo.is_potentially_hazardous_asteroid && (
                    <Chip
                      icon={<WarningAmberIcon />}
                      label="PHA"
                      color="error"
                      size="small"
                    />
                  )}
                  {neo.is_sentry_object && (
                    <Chip label="Sentry" color="warning" size="small" />
                  )}
                </Stack>

                <Tooltip title="View on JPL">
                  <Typography
                    component="a"
                    href={neo.nasa_jpl_url}
                    target="_blank"
                    rel="noreferrer"
                    variant="caption"
                    color="primary.main"
                    sx={{
                      textDecoration: "none",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    JPL ↗
                  </Typography>
                </Tooltip>
              </Stack>

              <Divider sx={{ mb: 1.5 }} />

              {/* Data grid */}
              <Stack
                direction="row"
                spacing={4}
                useFlexGap
                sx={{ flexWrap: "wrap" }}
              >
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Est. Diameter
                  </Typography>
                  <Typography variant="body2">{diameterLabel(neo)}</Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Closest Approach
                  </Typography>
                  <Typography variant="body2">
                    {closestApproach(neo)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {closestApproachKm(neo)}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Relative Speed
                  </Typography>
                  <Typography variant="body2">{speedLabel(neo)}</Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Magnitude (H)
                  </Typography>
                  <Typography variant="body2">
                    {neo.absolute_magnitude_h}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
