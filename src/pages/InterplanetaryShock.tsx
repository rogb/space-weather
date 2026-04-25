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
  Divider,
  Tooltip,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import useFetch from "../hooks/useFetch";
import type { InterplanetaryShock } from "../types/spaceWeatherTypes";
import {
  fetchInterplanetaryShocks,
  daysAgo,
  today,
} from "../api/spaceWeatherApi";

// ── Location chip colour helper ───────────────────────────────────────────
// Returns an MUI chip colour based on where the shock was detected.
function locationColour(
  location: string,
): "primary" | "secondary" | "warning" | "default" {
  if (location === "Earth") return "primary";
  if (location.startsWith("STEREO")) return "secondary";
  if (location === "L1") return "warning";
  return "default";
}

export default function InterplanetaryShocks() {
  // useFetch<T> — the same custom hook used by the Geomagnetic page.
  // T=InterplanetaryShock[] flows through: data comes back fully typed.
  const {
    data: shocks,
    loading,
    error,
    refetch,
  } = useFetch<InterplanetaryShock[]>(() =>
    fetchInterplanetaryShocks(daysAgo(365), today()),
  );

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

  return (
    <Box sx={{ p: 4 }}>
      {/* ── Page header ─────────────────────────────────────────── */}
      <Stack direction="row" spacing={2} sx={{ alignItems: "center", mb: 3 }}>
        <FlashOnIcon sx={{ color: "primary.main", fontSize: 32 }} />
        <Typography variant="h4">Interplanetary Shocks</Typography>
        <Chip label={`${shocks?.length ?? 0} events`} color="primary" />
        <Tooltip title="Refresh">
          <IconButton onClick={refetch}>
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Stack>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Showing the past 365 days. Shocks are pressure waves from solar events
        that travel through interplanetary space and can disturb Earth's
        magnetosphere.
      </Typography>

      {/* ── Empty state ─────────────────────────────────────────── */}
      {shocks?.length === 0 && (
        <Alert severity="info">
          No interplanetary shock events found for this date range.
        </Alert>
      )}

      {/* ── Event cards ─────────────────────────────────────────── */}
      <Stack spacing={2}>
        {shocks?.map((shock: InterplanetaryShock) => (
          <Card key={shock.activityID}>
            <CardContent>
              {/* Title row */}
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  mb: 1,
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ alignItems: "center" }}
                >
                  <Typography variant="h6" sx={{ fontSize: "1rem" }}>
                    {shock.activityID}
                  </Typography>
                  <Chip
                    label={shock.location}
                    color={locationColour(shock.location)}
                    size="small"
                  />
                </Stack>

                {/* Link to DONKI detail page */}
                <Tooltip title="View on DONKI">
                  <IconButton
                    size="small"
                    href={shock.link}
                    target="_blank"
                    rel="noreferrer"
                    component="a"
                  >
                    <OpenInNewIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>

              <Divider sx={{ mb: 1.5 }} />

              {/* Time row */}
              <Stack direction="row" spacing={4} sx={{ mb: 1.5 }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Event Time
                  </Typography>
                  <Typography variant="body2">
                    {new Date(shock.eventTime).toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Submitted
                  </Typography>
                  <Typography variant="body2">
                    {new Date(shock.submissionTime).toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Version
                  </Typography>
                  <Typography variant="body2">{shock.versionId}</Typography>
                </Box>
              </Stack>

              {/* Instruments */}
              {shock.instruments.length > 0 && (
                <Box sx={{ mb: 1.5 }}>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mb: 0.5 }}
                  >
                    Instruments
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ flexWrap: "wrap" }}
                  >
                    {shock.instruments.map((inst) => (
                      <Chip
                        key={inst.displayName}
                        label={inst.displayName}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Stack>
                </Box>
              )}

              {/* Linked events */}
              {shock.linkedEvents && shock.linkedEvents.length > 0 && (
                <Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mb: 0.5 }}
                  >
                    Linked Events
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ flexWrap: "wrap" }}
                  >
                    {shock.linkedEvents.map((ev) => (
                      <Chip
                        key={ev.activityID}
                        label={ev.activityID}
                        size="small"
                        color="warning"
                        variant="outlined"
                      />
                    ))}
                  </Stack>
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
