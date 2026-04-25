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
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import useFetch from "../hooks/useFetch";
import type { GeoStorm } from "../types/spaceWeatherTypes";
import { fetchGeoStorms, daysAgo, today } from "../api/spaceWeatherApi";

export default function Geomagnetic() {
  // One line replaces all the useState / useEffect boilerplate from the previous page.
  // T=GeoStorm[] flows through the hook — data comes back fully typed.
  const {
    data: storms,
    loading,
    error,
    refetch,
  } = useFetch<GeoStorm[]>(() => fetchGeoStorms(daysAgo(30), today()));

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
      <Stack direction="row" sx={{ mb: 3, alignItems: "center" }} spacing={2}>
        <Typography variant="h4">Geomagnetic Storms</Typography>
        <Chip label={`${storms?.length ?? 0} events`} color="secondary" />
        <IconButton onClick={refetch} title="Refresh">
          <RefreshIcon />
        </IconButton>
      </Stack>

      <Stack spacing={2}>
        {storms?.map((storm: GeoStorm) => (
          <Card key={storm.gstID}>
            <CardContent>
              <Typography variant="h6">Storm {storm.gstID}</Typography>
              <Typography color="text.secondary">
                Started: {new Date(storm.startTime).toLocaleString()}
              </Typography>
              <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {storm.allKpIndex.map((kp, i: number) => (
                  <Chip
                    key={i}
                    label={`Kp ${kp.kpIndex}`}
                    color={kp.kpIndex >= 7 ? "error" : "secondary"}
                    size="small"
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
