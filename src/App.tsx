import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import { ROUTES } from "./routes"; // ← from routes.ts, not from this file

import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import SolarFlares from "./pages/SolarFlares";
import Geomagnetic from "./pages/Geomagnetic";
import InterplanetaryShock from "./pages/InterplanetaryShock";
import Asteroids from "./pages/Asteroids";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Box
        sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <NavBar /> {/* rendered on every page — sits outside Routes */}
        <Box component="main" sx={{ flex: 1 }}>
          <Routes>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.SOLAR_FLARES} element={<SolarFlares />} />
            <Route path={ROUTES.GEOMAGNETIC} element={<Geomagnetic />} />
            <Route
              path={ROUTES.INTERPLANETARYSHOCK}
              element={<InterplanetaryShock />}
            />
            <Route path={ROUTES.ASTEROIDS} element={<Asteroids />} />
            <Route path={ROUTES.SETTINGS} element={<Settings />} />
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}
