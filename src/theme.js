import { createTheme } from "@mui/material/styles";

const buildTheme = (currentMode) => {
  return createTheme({
    palette: {
      mode: currentMode,
      primary: {
        main: "#c00000",
      },
    },
  });
};

export { buildTheme as getTheme };
