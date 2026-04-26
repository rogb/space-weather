import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { NavLink } from "react-router-dom";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { ROUTES } from "../routes"; // ← routes.ts, not App.tsx
import type { AppRoute } from "../routes";

// 'to' is constrained to AppRoute — a typo here is a compile error
interface NavItem {
  label: string;
  to: AppRoute;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: ROUTES.HOME },
  { label: "Solar Flares", to: ROUTES.SOLAR_FLARES },
  { label: "Geomagnetic", to: ROUTES.GEOMAGNETIC },
  { label: "IPS Events", to: ROUTES.INTERPLANETARYSHOCK },
  { label: "Asteroids", to: ROUTES.ASTEROIDS },
  { label: "Settings", to: ROUTES.SETTINGS },
];

export default function NavBar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <RocketLaunchIcon sx={{ mr: 1, color: "primary.main" }} />
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          Space Weather & Events
        </Typography>

        <Box sx={{ display: "flex", gap: 1 }}>
          {NAV_ITEMS.map(({ label, to }: NavItem) => (
            <NavLink
              key={to}
              to={to}
              end={to === ROUTES.HOME}
              style={({ isActive }: { isActive: boolean }) => ({
                textDecoration: "none",
                borderBottom: isActive
                  ? "2px solid #e8c84a"
                  : "2px solid transparent",
              })}
            >
              <Button sx={{ color: "white" }}>{label}</Button>
            </NavLink>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
