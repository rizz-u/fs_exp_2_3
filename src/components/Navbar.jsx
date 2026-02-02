import { AppBar, Toolbar, Typography, IconButton, Stack } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LogoutIcon from "@mui/icons-material/Logout";
import { drawerWidth } from "../layout/constants";
import { useAuth } from "../auth/AuthContext";

export default function Navbar({ mode, setMode }) {
  const { logout } = useAuth();

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: "#c00000",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6">CU Admin Dashboard</Typography>

        <Stack direction="row" spacing={1}>
          <IconButton
            color="inherit"
            onClick={() =>
              setMode(mode === "light" ? "dark" : "light")
            }
          >
            {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>

          <IconButton
            color="inherit"
            onClick={logout}
            title="Logout"
          >
            <LogoutIcon />
          </IconButton>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
