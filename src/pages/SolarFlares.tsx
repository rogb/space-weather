import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Chip,
  Stack,
} from "@mui/material";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import { getFlareClass } from "../types/spaceWeatherTypes";
import type { SolarFlare } from "../types/spaceWeatherTypes";
import { fetchSolarFlares, daysAgo, today } from "../api/spaceWeatherApi";

export default function SolarFlares() {
  const [flares, setFlares] = useState<SolarFlare[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // ─────────── Data fetching ─────────────────────────────────────────────────
  useEffect(() => {
    // Async function defined inside the effect, then immediately called.
    async function load(): Promise<void> {
      try {
        const data = await fetchSolarFlares(daysAgo(30), today());
        setFlares(data); // TS confirms data is SolarFlare[]
      } catch (err) {
        // In strict TS, err is 'unknown' — narrow before using it
        setError(err instanceof Error ? err.message : "Unknown error");
        console.log(err);
      } finally {
        setLoading(false); // always runs — hides spinner on success or failure
      }
    }
    void load();
  }, []);

  // ── Render: handle each of the three states ──────────────────────
  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Alert severity="error" sx={{ m: 4 }}>
        {error}
      </Alert>
    );

  return (
    // spacing={2} alignItems="center" mb={3}
    <Box sx={{ p: 4 }}>
      <Stack direction="row" spacing={2} sx={{ mb: 3, alignItems: "center" }}>
        <WbSunnyIcon sx={{ color: "primary.main", fontSize: 32 }} />
        <Typography variant="h4">Solar Flares</Typography>
        <Chip label={`${flares.length} events`} color="primary" />
      </Stack>

      <Stack spacing={2}>
        {flares.map((flare: SolarFlare) => (
          <Card key={flare.flrID}>
            <CardContent>
              <Stack
                direction="row"
                sx={{ justifyContent: "space-between", alignItems: "center" }}
              >
                <Typography variant="h6">{flare.classType} Flare</Typography>
                <Chip
                  label={flare.classType}
                  color={
                    getFlareClass(flare.classType) === "X" ? "error" : "warning"
                  }
                  size="small"
                />
              </Stack>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Peak: {new Date(flare.peakTime).toLocaleString()}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Region: {flare.activeRegionNum ?? "unknown"} ·{" "}
                {flare.sourceLocation}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
