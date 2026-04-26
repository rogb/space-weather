import type { ReactNode } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardActionArea,
  CardContent,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import { ROUTES } from "../routes";
import type { AppRoute } from "../routes";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

// ReactNode = anything React can render: JSX, string, number, null…
interface Section {
  title: string;

  icon: ReactNode;

  path: AppRoute; // constrained — must be a real route

  desc: string;
}

const SECTIONS: Section[] = [
  {
    title: "Solar Flares",
    icon: <WbSunnyIcon />,
    path: ROUTES.SOLAR_FLARES,
    desc: "Live flare events fetched with useEffect on page mount.",
  },
  {
    title: "Geomagnetic Storms",
    icon: <ThunderstormIcon />,
    path: ROUTES.GEOMAGNETIC,
    desc: "Storm data loaded through the reusable useFetch<T> hook.",
  },
  {
    title: "Near-Earth Asteroids",
    icon: <RocketLaunchIcon />,
    path: ROUTES.ASTEROIDS,
    desc: "NeoWs feed — close approaches, sizes, and hazard status.",
  },
];

export default function Home() {
  const navigate = useNavigate(); // typed NavigateFunction from React Router

  return (
    <Box sx={{ p: 6, maxWidth: 800, mx: "auto" }}>
      <Typography variant="h3" gutterBottom>
        Space Weather Dashboard
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 5 }}>
        Live data from NASA's DONKI API via Node-RED. React + TypeScript + MUI.
      </Typography>

      <Grid container spacing={3}>
        {SECTIONS.map(({ title, icon, path, desc }: Section) => (
          <Grid size={{ xs: 12, md: 6 }} key={path}>
            <Card sx={{ height: "100%" }}>
              <CardActionArea
                sx={{ height: "100%" }}
                onClick={() => navigate(path)}
              >
                <CardContent>
                  <Box sx={{ color: "primary.main", mb: 1 }}>{icon}</Box>
                  <Typography variant="h5" gutterBottom>
                    {title}
                  </Typography>
                  <Typography color="text.secondary">{desc}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Button
        variant="outlined"
        sx={{ mt: 4 }}
        onClick={() => navigate(ROUTES.SETTINGS)}
      >
        Configure date range →
      </Button>
    </Box>
  );
}
