import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";

import TopNavbar from "./components/Navbar";
import SideMenu from "./components/Sidebar";

import HomePage from "./pages/Dashboard";
import UserPage from "./pages/Users";
import ReportPage from "./pages/Reports";
import LoginPage from "./pages/Login";

import { drawerWidth } from "./layout/constants";
import SecureRoute from "./auth/ProtectedRoute";
import { useAuth } from "./auth/AuthContext";

const App = ({ mode, setMode }) => {
  const auth = useAuth();

  const renderProtectedLayout = () => {
    return (
      <Box sx={{ display: "flex" }}>
        <TopNavbar mode={mode} setMode={setMode} />
        <SideMenu />

        <Box
          component="main"
          sx={{
            flex: 1,
            padding: 3,
            marginLeft: { xs: 0, sm: `${drawerWidth}px` },
          }}
        >
          <Toolbar />

          <Routes>
            <Route
              path="/"
              element={
                <SecureRoute>
                  <HomePage />
                </SecureRoute>
              }
            />

            <Route
              path="/users"
              element={
                <SecureRoute>
                  <UserPage />
                </SecureRoute>
              }
            />

            <Route
              path="/reports"
              element={
                <SecureRoute>
                  <ReportPage />
                </SecureRoute>
              }
            />
          </Routes>
        </Box>
      </Box>
    );
  };

  const renderLoginLayout = () => {
    return (
      <Routes>
        <Route path="*" element={<LoginPage />} />
      </Routes>
    );
  };

  return (
    <Router>
      {auth.user ? renderProtectedLayout() : renderLoginLayout()}
    </Router>
  );
};

export default App;
