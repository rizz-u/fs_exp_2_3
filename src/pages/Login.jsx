import { Button, TextField, Card, CardContent, Typography, Box } from "@mui/material";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login("admin");
    navigate("/");
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
      <Card sx={{ maxWidth: 400, width: "100%", p: 2 }}>
        <CardContent>
          <Typography variant="h5" mb={3} textAlign="center">
            Admin Login
          </Typography>

          <TextField fullWidth label="Username" margin="normal" defaultValue="admin" />
          <TextField fullWidth label="Password" type="password" margin="normal" defaultValue="password" />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 3, bgcolor: "#c00000" }}
            onClick={handleLogin}
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
