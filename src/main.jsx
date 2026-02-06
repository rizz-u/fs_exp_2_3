import React, { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";

import { ThemeProvider, CssBaseline } from "@mui/material";

import App from "./App";
import { getTheme } from "./theme";
import { AuthProvider } from "./auth/AuthContext";

const RootComponent = () => {
  const [themeMode, setThemeMode] = useState("light");

  const theme = getTheme(themeMode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AuthProvider>
        <App mode={themeMode} setMode={setThemeMode} />
      </AuthProvider>
    </ThemeProvider>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <StrictMode>
    <RootComponent />
  </StrictMode>
);
