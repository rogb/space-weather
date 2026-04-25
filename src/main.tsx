import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#e8c84a" },
    secondary: { main: "#4af0c8" },
    background: { default: "#0d0f14", paper: "#13161e" },
  },
});

// getElementById returns HTMLElement | null.
// The ! asserts it is never null — safe because index.html always has <div id="root">.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
