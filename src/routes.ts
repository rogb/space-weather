// No React imports — just plain TypeScript constants.
// Both App.tsx and NavBar.tsx import from here.
// Neither imports from the other, so there is no circular dependency.

// 'as const' makes each value a literal type, not just string.
// Without it: HOME is typed as string → navigate('/typo') would not error.
// With it:    HOME is typed as '/'    → navigate('/typo') IS a TS error.
export const ROUTES = {
  HOME: "/" as const,
  SOLAR_FLARES: "/solar-flares" as const,
  GEOMAGNETIC: "/geomagnetic" as const,
  INTERPLANETARYSHOCK: "/interplanetary-shock" as const,
  SETTINGS: "/settings" as const,
  ASTEROIDS: "/asteroids" as const,
};

// Derives the union type: '/' | '/solar-flares' | '/geomagnetic' | '/settings'
// Add a new entry to ROUTES above and this type updates automatically everywhere.
export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
